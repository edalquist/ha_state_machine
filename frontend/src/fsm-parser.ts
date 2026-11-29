import yaml from "js-yaml";

export type EditorFormat = "yaml" | "json";

export interface FsmIssue {
  errorKey: string;
  path: string;
  message: string;
}

export interface FsmTransitionEdge {
  source: string;
  trigger: string;
  dest: string;
}

export interface FsmTimeoutSpec {
  after: number;
  to: string;
}

export interface ParsedFsm {
  initial: string;
  states: string[];
  transitions: FsmTransitionEdge[];
  timeouts: Record<string, FsmTimeoutSpec>;
  wildcards: Record<string, string>;
}

export interface ValidationResult {
  config: ParsedFsm | null;
  issues: FsmIssue[];
}

const WILDCARD_STATE = "*";

export function parseDocument(text: string, format: EditorFormat): unknown {
  if (format === "json") {
    return JSON.parse(text);
  }
  const loaded = yaml.load(text);
  if (loaded === undefined) {
    throw new Error("YAML document is empty");
  }
  return loaded;
}

export function serializeDocument(schema: unknown, format: EditorFormat): string {
  if (format === "json") {
    return JSON.stringify(schema, null, 2);
  }
  return yaml.dump(schema, {
    indent: 2,
    lineWidth: 100,
    noRefs: true,
    sortKeys: false,
  });
}

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return typeof val === "object" && val !== null && !Array.isArray(val);
}

export function validateFsmSchema(schema: unknown): ValidationResult {
  if (!isPlainObject(schema)) {
    return {
      config: null,
      issues: [
        {
          errorKey: "invalid_schema",
          path: "$",
          message: "Schema must be a JSON/YAML object",
        },
      ],
    };
  }

  const issues: FsmIssue[] = [];
  let initial: string | null = null;

  const stateObj = schema.state;
  if (!isPlainObject(stateObj)) {
    issues.push({
      errorKey: "no_state_or_status",
      path: "state",
      message: "Schema does not have a valid 'state' mapping",
    });
  } else {
    const rawInitial = stateObj.status;
    if (typeof rawInitial !== "string" || !rawInitial.trim()) {
      issues.push({
        errorKey: "no_state_or_status",
        path: "state.status",
        message: "Schema does not specify a non-empty 'state.status'",
      });
    } else if (rawInitial === WILDCARD_STATE) {
      issues.push({
        errorKey: "no_state_or_status",
        path: "state.status",
        message: "Initial 'state.status' cannot be wildcard '*'",
      });
    } else {
      initial = rawInitial;
    }
  }

  const discoveredStates = new Set<string>();
  const transitions: FsmTransitionEdge[] = [];
  const timeouts: Record<string, FsmTimeoutSpec> = {};
  const wildcards: Record<string, string> = {};

  const transitionsObj = schema.transitions;
  if (!isPlainObject(transitionsObj) || Object.keys(transitionsObj).length === 0) {
    issues.push({
      errorKey: "no_transitions",
      path: "transitions",
      message: "Schema must define a non-empty 'transitions' mapping",
    });
  } else {
    if (initial !== null && !(initial in transitionsObj)) {
      discoveredStates.add(initial);
    }

    for (const [sourceState, triggers] of Object.entries(transitionsObj)) {
      if (!sourceState.trim()) {
        issues.push({
          errorKey: "invalid_transitions",
          path: `transitions.${JSON.stringify(sourceState)}`,
          message: `State name ${JSON.stringify(sourceState)} under 'transitions' must be a non-empty string`,
        });
        continue;
      }

      if (!isPlainObject(triggers)) {
        issues.push({
          errorKey: "invalid_transitions",
          path: `transitions.${sourceState}`,
          message: `Transitions for state '${sourceState}' must be a mapping`,
        });
        continue;
      }

      const isWildcard = sourceState === WILDCARD_STATE;
      if (!isWildcard) {
        discoveredStates.add(sourceState);
      }

      for (const [triggerName, target] of Object.entries(triggers)) {
        if (!triggerName.trim()) {
          issues.push({
            errorKey: "invalid_transitions",
            path: `transitions.${sourceState}.${JSON.stringify(triggerName)}`,
            message: `Trigger name ${JSON.stringify(triggerName)} in state '${sourceState}' must be a non-empty string`,
          });
          continue;
        }

        if (triggerName === "timeout") {
          if (isWildcard) {
            issues.push({
              errorKey: "invalid_timeout",
              path: "transitions.*.timeout",
              message: "Timeout is not supported on wildcard '*' transitions",
            });
            continue;
          }
          if (!isPlainObject(target)) {
            issues.push({
              errorKey: "invalid_timeout",
              path: `transitions.${sourceState}.timeout`,
              message: `Timeout in state '${sourceState}' must be a mapping with 'after' and 'to'`,
            });
            continue;
          }

          const after = target.after;
          const afterValid =
            typeof after === "number" && Number.isFinite(after) && after > 0;
          if (!afterValid) {
            issues.push({
              errorKey: "invalid_timeout",
              path: `transitions.${sourceState}.timeout.after`,
              message: `Timeout 'after' in state '${sourceState}' must be a positive number (got ${JSON.stringify(after)})`,
            });
          }

          const dest = target.to;
          const destValid =
            typeof dest === "string" && Boolean(dest.trim()) && dest !== WILDCARD_STATE;
          if (!destValid) {
            issues.push({
              errorKey: "invalid_timeout",
              path: `transitions.${sourceState}.timeout.to`,
              message: `Timeout 'to' in state '${sourceState}' must be a non-empty, non-wildcard string (got ${JSON.stringify(dest)})`,
            });
          }

          if (afterValid && destValid) {
            timeouts[sourceState] = { after: after as number, to: dest as string };
            discoveredStates.add(dest as string);
          }
          continue;
        }

        if (target === null || (typeof target === "string" && !target.trim())) {
          continue;
        }

        if (typeof target !== "string" || target === WILDCARD_STATE) {
          issues.push({
            errorKey: "invalid_transitions",
            path: `transitions.${sourceState}.${triggerName}`,
            message: `Destination for trigger '${triggerName}' in state '${sourceState}' must be a non-wildcard state name, empty string, or null`,
          });
          continue;
        }

        discoveredStates.add(target);
        if (isWildcard) {
          wildcards[triggerName] = target;
        } else {
          transitions.push({ source: sourceState, trigger: triggerName, dest: target });
        }
      }
    }

    const hasTimeout = Object.keys(timeouts).length > 0;
    const hasWildcard = Object.keys(wildcards).length > 0;
    const hasTransitionsIssue = issues.some((i) => i.path.startsWith("transitions"));
    if (transitions.length === 0 && !hasTimeout && !hasWildcard && !hasTransitionsIssue) {
      issues.push({
        errorKey: "no_transitions",
        path: "transitions",
        message: "Schema must define at least one transition or timeout",
      });
    }
  }

  if (issues.length > 0 || initial === null) {
    return { config: null, issues };
  }

  return {
    config: {
      initial,
      states: Array.from(discoveredStates),
      transitions,
      timeouts,
      wildcards,
    },
    issues: [],
  };
}
