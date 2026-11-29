import { describe, expect, it } from "vitest";
import { renderStateDiagramSvg } from "./diagram";
import {
  parseDocument,
  serializeDocument,
  validateFsmSchema,
} from "./fsm-parser";
import { renderMarkdown } from "./markdown-shim";

const DRYER_SCHEMA = {
  state: { status: "IDLE" },
  transitions: {
    IDLE: { above: "STARTING" },
    STARTING: { timeout: { after: 1, to: "RUNNING" }, below: "IDLE" },
    RUNNING: { below: "STOPPING", pulse: "RUNNING" },
    STOPPING: { timeout: { after: 120, to: "DONE" }, above: "RUNNING" },
    DONE: { timeout: { after: 15, to: "IDLE" } },
  },
};

describe("fsm-parser", () => {
  it("parses and serializes JSON and YAML round-trips", () => {
    const jsonText = serializeDocument(DRYER_SCHEMA, "json");
    expect(parseDocument(jsonText, "json")).toEqual(DRYER_SCHEMA);

    const yamlText = serializeDocument(DRYER_SCHEMA, "yaml");
    expect(parseDocument(yamlText, "yaml")).toEqual(DRYER_SCHEMA);
  });

  it("throws on empty YAML documents", () => {
    expect(() => parseDocument("", "yaml")).toThrow();
    expect(() => parseDocument("   \n# comment\n", "yaml")).toThrow();
  });

  it("validates a complete schema and discovers states and timeouts", () => {
    const res = validateFsmSchema(DRYER_SCHEMA);
    expect(res.issues).toEqual([]);
    expect(res.config?.initial).toBe("IDLE");
    expect(res.config?.states).toEqual([
      "IDLE",
      "STARTING",
      "RUNNING",
      "STOPPING",
      "DONE",
    ]);
    expect(res.config?.timeouts.STARTING).toEqual({ after: 1, to: "RUNNING" });
  });

  it("collects multiple validation issues in a single pass", () => {
    const res = validateFsmSchema({
      state: { status: "*" },
      transitions: {
        "*": { timeout: { after: 5, to: "A" } },
        A: { go: 123, timeout: { after: -1, to: "" } },
      },
    });
    expect(res.config).toBeNull();
    expect(res.issues.map((i) => i.path)).toEqual([
      "state.status",
      "transitions.*.timeout",
      "transitions.A.go",
      "transitions.A.timeout.after",
      "transitions.A.timeout.to",
    ]);
  });

  it("supports wildcard rules and explicit ignores", () => {
    const res = validateFsmSchema({
      state: { status: "OFF" },
      transitions: {
        "*": { power_off: "OFF" },
        OFF: { power_off: "", start: "ON" },
      },
    });
    expect(res.issues).toEqual([]);
    expect(res.config?.wildcards).toEqual({ power_off: "OFF" });
    expect(res.config?.states).toEqual(["OFF", "ON"]);
  });

  it("rejects schemas with only explicit ignores and no active transitions", () => {
    const res = validateFsmSchema({
      state: { status: "IDLE" },
      transitions: {
        IDLE: { noop: null, blank: "" },
      },
    });
    expect(res.config).toBeNull();
    expect(res.issues).toHaveLength(1);
    expect(res.issues[0].errorKey).toBe("no_transitions");
  });

  it("renders valid and placeholder SVG diagrams", () => {
    const valid = validateFsmSchema(DRYER_SCHEMA);
    const svg = renderStateDiagramSvg(valid.config);
    expect(svg).toContain("<svg");
    expect(svg).toContain("IDLE");
    expect(svg).toContain("120s");

    const placeholder = renderStateDiagramSvg(null);
    expect(placeholder).toContain("Fix schema errors");
  });

  it("renders safe inline markdown in the tooltip shim", () => {
    expect(renderMarkdown("Use `status` and **IDLE**<script>", true)).toBe(
      "Use <code>status</code> and <strong>IDLE</strong>&lt;script&gt;"
    );
    expect(renderMarkdown("a\nb", false)).toBe("a<br />b");
  });
});
