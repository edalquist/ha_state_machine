import { autocompletion, completionKeymap } from "@codemirror/autocomplete";
import {
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
} from "@codemirror/commands";
import {
  bracketMatching,
  defaultHighlightStyle,
  indentOnInput,
  syntaxHighlighting,
} from "@codemirror/language";
import { linter, lintGutter, type Diagnostic } from "@codemirror/lint";
import { Compartment, EditorState } from "@codemirror/state";
import {
  drawSelection,
  EditorView,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
  lineNumbers,
} from "@codemirror/view";
import { jsonSchema } from "codemirror-json-schema";
import { yamlSchema } from "codemirror-json-schema/yaml";

import rawFsmSchema from "../../fsm.schema.json";
import {
  parseDocument,
  validateFsmSchema,
  type EditorFormat,
  type FsmIssue,
  type ParsedFsm,
} from "./fsm-parser";

type EditorJsonSchema = NonNullable<Parameters<typeof jsonSchema>[0]>;

function buildEditorSchema(): EditorJsonSchema {
  const cloned = JSON.parse(JSON.stringify(rawFsmSchema)) as Record<
    string,
    unknown
  >;
  const defs = cloned.$defs as Record<string, Record<string, unknown>> | undefined;
  const timeoutRule = defs?.timeoutRule;
  const props = timeoutRule?.properties as
    | Record<string, Record<string, unknown>>
    | undefined;
  if (props?.after) {
    // codemirror-json-schema uses Draft-04 internally, where exclusiveMinimum is boolean
    props.after = {
      type: "number",
      minimum: 0,
      exclusiveMinimum: true,
      description: props.after.description,
    };
  }
  return cloned as unknown as EditorJsonSchema;
}

const EDITOR_SCHEMA: EditorJsonSchema = buildEditorSchema();

const haTheme = EditorView.theme({
  "&": {
    height: "100%",
    minHeight: "360px",
    fontSize: "13px",
    backgroundColor: "var(--card-background-color, #ffffff)",
    color: "var(--primary-text-color, #212121)",
  },
  ".cm-scroller": {
    fontFamily:
      "var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace)",
    lineHeight: "1.55",
  },
  ".cm-gutters": {
    backgroundColor: "var(--secondary-background-color, #f5f5f5)",
    color: "var(--secondary-text-color, #727272)",
    borderRight: "1px solid var(--divider-color, #e0e0e0)",
  },
  ".cm-activeLine": {
    backgroundColor: "rgba(127, 127, 127, 0.08)",
  },
  ".cm-activeLineGutter": {
    backgroundColor: "rgba(127, 127, 127, 0.14)",
  },
  "&.cm-focused .cm-cursor": {
    borderLeftColor: "var(--primary-color, #03a9f4)",
  },
  ".cm-tooltip": {
    backgroundColor: "var(--card-background-color, #ffffff)",
    color: "var(--primary-text-color, #212121)",
    border: "1px solid var(--divider-color, #e0e0e0)",
  },
});

export interface EditorStateSnapshot {
  text: string;
  issues: FsmIssue[];
  parsedConfig: ParsedFsm | null;
  syntaxError: string | null;
}

export interface FsmEditorOptions {
  parent: HTMLElement;
  root: ShadowRoot | Document;
  initialDoc: string;
  format: EditorFormat;
  onUpdate: (snapshot: EditorStateSnapshot) => void;
}

export class FsmCodeEditor {
  private readonly view: EditorView;
  private readonly modeCompartment = new Compartment();
  private readonly onUpdate: (snapshot: EditorStateSnapshot) => void;
  private format: EditorFormat;
  private suppressUpdate = false;

  constructor(options: FsmEditorOptions) {
    this.format = options.format;
    this.onUpdate = options.onUpdate;

    const semanticLinter = linter((view): Diagnostic[] => {
      const text = view.state.doc.toString();
      try {
        const parsed = parseDocument(text, this.format);
        const { issues } = validateFsmSchema(parsed);
        const noTransitions = issues.find(
          (issue) => issue.errorKey === "no_transitions"
        );
        if (!noTransitions) {
          return [];
        }
        const idx = text.indexOf("transitions");
        const from = idx >= 0 ? idx : 0;
        const to = idx >= 0 ? idx + "transitions".length : Math.min(1, text.length);
        return [
          {
            from,
            to,
            severity: "error",
            message: noTransitions.message,
          },
        ];
      } catch (err) {
        if (this.format === "yaml") {
          const message = err instanceof Error ? err.message : "Invalid YAML";
          return [
            {
              from: 0,
              to: Math.min(1, text.length),
              severity: "error",
              message,
            },
          ];
        }
        return [];
      }
    });

    const state = EditorState.create({
      doc: options.initialDoc,
      extensions: [
        lineNumbers(),
        highlightActiveLineGutter(),
        history(),
        drawSelection(),
        indentOnInput(),
        syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
        bracketMatching(),
        autocompletion(),
        highlightActiveLine(),
        lintGutter(),
        keymap.of([
          ...defaultKeymap,
          ...historyKeymap,
          ...completionKeymap,
          indentWithTab,
        ]),
        haTheme,
        this.modeCompartment.of(this.buildModeExtension(this.format)),
        semanticLinter,
        EditorView.updateListener.of((update) => {
          if (update.docChanged && !this.suppressUpdate) {
            this.emitSnapshot(update.state.doc.toString());
          }
        }),
      ],
    });

    this.view = new EditorView({
      state,
      parent: options.parent,
      root: options.root,
    });

    this.emitSnapshot(options.initialDoc);
  }

  private buildModeExtension(format: EditorFormat) {
    return format === "json"
      ? jsonSchema(EDITOR_SCHEMA)
      : yamlSchema(EDITOR_SCHEMA);
  }

  private emitSnapshot(text: string): void {
    try {
      const parsed = parseDocument(text, this.format);
      const { config, issues } = validateFsmSchema(parsed);
      this.onUpdate({
        text,
        issues,
        parsedConfig: config,
        syntaxError: null,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this.onUpdate({
        text,
        issues: [],
        parsedConfig: null,
        syntaxError: message,
      });
    }
  }

  getDoc(): string {
    return this.view.state.doc.toString();
  }

  setDoc(text: string): void {
    this.suppressUpdate = true;
    try {
      this.view.dispatch({
        changes: { from: 0, to: this.view.state.doc.length, insert: text },
      });
    } finally {
      this.suppressUpdate = false;
    }
    this.emitSnapshot(text);
  }

  setFormat(format: EditorFormat, nextDoc?: string): void {
    this.format = format;
    this.suppressUpdate = true;
    try {
      this.view.dispatch({
        effects: this.modeCompartment.reconfigure(
          this.buildModeExtension(format)
        ),
        ...(nextDoc !== undefined
          ? {
              changes: {
                from: 0,
                to: this.view.state.doc.length,
                insert: nextDoc,
              },
            }
          : {}),
      });
    } finally {
      this.suppressUpdate = false;
    }
    this.emitSnapshot(this.view.state.doc.toString());
  }

  destroy(): void {
    this.view.destroy();
  }
}
