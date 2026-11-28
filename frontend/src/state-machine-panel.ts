import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { unsafeHTML } from "lit/directives/unsafe-html.js";

import { renderStateDiagramSvg } from "./diagram";
import { FsmCodeEditor, type EditorStateSnapshot } from "./editor";
import {
  parseDocument,
  serializeDocument,
  type EditorFormat,
  type FsmIssue,
  type ParsedFsm,
} from "./fsm-parser";

interface HomeAssistantLike {
  callWS<T = unknown>(msg: Record<string, unknown>): Promise<T>;
  themes?: {
    darkMode?: boolean;
  };
}

interface StateMachineEntry {
  entry_id: string;
  title: string;
  entity_id: string | null;
  schema: Record<string, unknown>;
}

interface StatusBanner {
  kind: "success" | "error";
  text: string;
}

export class StateMachinePanel extends LitElement {
  static properties = {
    hass: { attribute: false },
    narrow: { type: Boolean },
    route: { attribute: false },
    _entries: { state: true },
    _selectedEntryId: { state: true },
    _format: { state: true },
    _issues: { state: true },
    _syntaxError: { state: true },
    _parsedConfig: { state: true },
    _loading: { state: true },
    _reloading: { state: true },
    _saving: { state: true },
    _dirty: { state: true },
    _status: { state: true },
  };

  declare hass: HomeAssistantLike | undefined;
  declare narrow: boolean;
  declare route: unknown;
  declare private _entries: StateMachineEntry[];
  declare private _selectedEntryId: string;
  declare private _format: EditorFormat;
  declare private _issues: FsmIssue[];
  declare private _syntaxError: string | null;
  declare private _parsedConfig: ParsedFsm | null;
  declare private _loading: boolean;
  declare private _reloading: boolean;
  declare private _saving: boolean;
  declare private _dirty: boolean;
  declare private _status: StatusBanner | null;

  private _loadedOnce = false;
  private _editor?: FsmCodeEditor;

  constructor() {
    super();
    this.narrow = false;
    this._entries = [];
    this._selectedEntryId = "";
    this._format = "yaml";
    this._issues = [];
    this._syntaxError = null;
    this._parsedConfig = null;
    this._loading = true;
    this._reloading = false;
    this._saving = false;
    this._dirty = false;
    this._status = null;
  }

  static styles = css`
    :host {
      display: block;
      min-height: 100%;
      background-color: var(--primary-background-color, #fafafa);
      color: var(--primary-text-color, #212121);
      font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
      box-sizing: border-box;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .page {
      max-width: 1400px;
      margin: 0 auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .header-card,
    .workspace-card {
      background-color: var(--card-background-color, #ffffff);
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 12px;
      overflow: hidden;
    }

    .toolbar {
      padding: 12px 16px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }

    .toolbar-left,
    .toolbar-right {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .title {
      font-size: 16px;
      font-weight: 600;
      margin: 0;
    }

    .hint-bar {
      padding: 8px 16px;
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      background-color: var(--secondary-background-color, #f5f5f5);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    select {
      background-color: var(--card-background-color, #ffffff);
      color: var(--primary-text-color, #212121);
      border: 1px solid var(--divider-color, #cccccc);
      border-radius: 6px;
      padding: 6px 10px;
      font-size: 13px;
    }

    .segmented {
      display: inline-flex;
      border: 1px solid var(--divider-color, #cccccc);
      border-radius: 6px;
      overflow: hidden;
    }

    .segmented button {
      border: none;
      background: transparent;
      color: var(--secondary-text-color, #727272);
      padding: 6px 12px;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
    }

    .segmented button.active {
      background-color: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #ffffff);
    }

    .btn {
      border: 1px solid var(--divider-color, #cccccc);
      background-color: var(--card-background-color, #ffffff);
      color: var(--primary-text-color, #212121);
      border-radius: 6px;
      padding: 6px 14px;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
    }

    .btn.primary {
      background-color: var(--primary-color, #03a9f4);
      border-color: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #ffffff);
    }

    .btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 500;
      border: 1px solid currentColor;
    }

    .badge.valid {
      color: var(--success-color, #4caf50);
    }

    .badge.invalid {
      color: var(--error-color, #db4437);
    }

    .status-banner {
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 13px;
      border: 1px solid;
    }

    .status-banner.success {
      border-color: var(--success-color, #4caf50);
      color: var(--success-color, #4caf50);
      background-color: var(--card-background-color, #ffffff);
    }

    .status-banner.error {
      border-color: var(--error-color, #db4437);
      color: var(--error-color, #db4437);
      background-color: var(--card-background-color, #ffffff);
    }

    .split {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }

    @media (max-width: 960px) {
      .split {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    .pane {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .pane + .pane {
      border-left: 1px solid var(--divider-color, #e0e0e0);
    }

    @media (max-width: 960px) {
      .pane + .pane {
        border-left: none;
        border-top: 1px solid var(--divider-color, #e0e0e0);
      }
    }

    .pane-header {
      padding: 8px 14px;
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .editor-host {
      flex: 1;
      min-height: 360px;
      max-height: 520px;
      overflow: auto;
    }

    .problems {
      border-top: 1px solid var(--divider-color, #e0e0e0);
      background-color: var(--secondary-background-color, #f5f5f5);
      padding: 10px 14px;
      font-size: 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      max-height: 150px;
      overflow: auto;
    }

    .problem-item {
      color: var(--error-color, #db4437);
      font-family: var(
        --code-font-family,
        ui-monospace,
        SFMono-Regular,
        Menlo,
        monospace
      );
    }

    .diagram-wrap {
      flex: 1;
      min-height: 360px;
      padding: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .diagram-wrap svg {
      width: 100%;
      height: auto;
      max-height: 440px;
    }

    .diagram-footer {
      border-top: 1px solid var(--divider-color, #e0e0e0);
      background-color: var(--secondary-background-color, #f5f5f5);
      padding: 10px 14px;
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .empty-state {
      padding: 36px 20px;
      text-align: center;
      color: var(--secondary-text-color, #727272);
      font-size: 14px;
    }
  `;

  connectedCallback(): void {
    super.connectedCallback();
    if (this.hass && !this._loadedOnce) {
      void this._loadEntries();
    }
  }

  protected updated(changed: PropertyValues): void {
    if (changed.has("hass") && this.hass && !this._loadedOnce) {
      void this._loadEntries();
    }
    if (changed.has("hass") && this._editor) {
      this._editor.setDarkMode(this._isDarkMode());
    }
    if (changed.has("route") && this._entries.length > 0) {
      const requestedId = this._entryIdFromLocation();
      if (
        requestedId &&
        requestedId !== this._selectedEntryId &&
        this._entries.some((e) => e.entry_id === requestedId)
      ) {
        this._selectedEntryId = requestedId;
        this._status = null;
        this._syncEditorToSelected();
      }
    }
    if (this._entries.length > 0 && !this._editor) {
      this._mountEditor();
    }
  }

  private _entryIdFromLocation(): string | null {
    return new URLSearchParams(window.location.search).get("entry_id");
  }

  private _updateLocationEntryId(entryId: string): void {
    const url = new URL(window.location.href);
    url.searchParams.set("entry_id", entryId);
    window.history.replaceState(null, "", url.toString());
  }

  private _isDarkMode(): boolean {
    if (typeof this.hass?.themes?.darkMode === "boolean") {
      return this.hass.themes.darkMode;
    }
    return Boolean(window.matchMedia?.("(prefers-color-scheme: dark)").matches);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._editor?.destroy();
    this._editor = undefined;
  }

  private async _loadEntries(): Promise<void> {
    if (!this.hass) return;
    const isInitialLoad = !this._loadedOnce;
    this._loadedOnce = true;
    if (isInitialLoad) {
      this._loading = true;
    } else {
      this._reloading = true;
    }
    try {
      const res = await this.hass.callWS<{ entries: StateMachineEntry[] }>({
        type: "state_machine/list_entries",
      });
      this._entries = res.entries ?? [];
      const requestedId = this._entryIdFromLocation();
      if (
        requestedId &&
        this._entries.some((e) => e.entry_id === requestedId)
      ) {
        this._selectedEntryId = requestedId;
      } else if (
        this._entries.length > 0 &&
        !this._entries.some((e) => e.entry_id === this._selectedEntryId)
      ) {
        this._selectedEntryId = this._entries[0].entry_id;
      }
      this._dirty = false;
      this._status = null;
      this._loading = false;
      await this.updateComplete;
      this._mountEditor();
      this._syncEditorToSelected();
    } catch (err) {
      this._loading = false;
      this._status = {
        kind: "error",
        text: err instanceof Error ? err.message : "Failed to load entries",
      };
    } finally {
      this._reloading = false;
    }
  }

  private _mountEditor(): void {
    if (this._editor) return;
    const host = this.shadowRoot?.querySelector<HTMLElement>("#editor-host");
    if (!host || !this.shadowRoot) return;

    const selected = this._selectedEntry();
    const initialDoc = selected
      ? serializeDocument(selected.schema, this._format)
      : "";

    this._editor = new FsmCodeEditor({
      parent: host,
      root: this.shadowRoot,
      initialDoc,
      format: this._format,
      dark: this._isDarkMode(),
      onUpdate: (snapshot: EditorStateSnapshot) => {
        this._issues = snapshot.issues;
        this._syntaxError = snapshot.syntaxError;
        this._parsedConfig = snapshot.parsedConfig;
        this._dirty = true;
      },
    });
    this._dirty = false;
  }

  private _selectedEntry(): StateMachineEntry | undefined {
    return this._entries.find((e) => e.entry_id === this._selectedEntryId);
  }

  private _syncEditorToSelected(): void {
    const entry = this._selectedEntry();
    if (!entry || !this._editor) return;
    this._editor.setDoc(serializeDocument(entry.schema, this._format));
    this._dirty = false;
  }

  private _onEntrySelected(e: Event): void {
    const select = e.target as HTMLSelectElement;
    this._selectedEntryId = select.value;
    this._status = null;
    this._updateLocationEntryId(select.value);
    this._syncEditorToSelected();
  }

  private _onFormatChange(nextFormat: EditorFormat): void {
    if (nextFormat === this._format || !this._editor) return;
    try {
      const parsed = parseDocument(this._editor.getDoc(), this._format);
      const converted = serializeDocument(parsed, nextFormat);
      const wasDirty = this._dirty;
      this._format = nextFormat;
      this._editor.setFormat(nextFormat, converted);
      this._dirty = wasDirty;
      this._status = null;
    } catch {
      this._status = {
        kind: "error",
        text: "Fix syntax errors before switching between YAML and JSON.",
      };
    }
  }

  private async _onSave(): Promise<void> {
    if (!this.hass || !this._editor || !this._selectedEntryId) return;
    const entry = this._selectedEntry();
    if (!entry) return;

    let parsed: unknown;
    try {
      parsed = parseDocument(this._editor.getDoc(), this._format);
    } catch (err) {
      this._status = {
        kind: "error",
        text: err instanceof Error ? err.message : "Invalid configuration syntax",
      };
      return;
    }

    this._saving = true;
    this._status = null;
    try {
      const saved = await this.hass.callWS<{
        entry_id: string;
        schema: Record<string, unknown>;
      }>({
        type: "state_machine/save_schema",
        entry_id: this._selectedEntryId,
        schema: parsed,
      });
      this._entries = this._entries.map((item) =>
        item.entry_id === saved.entry_id
          ? { ...item, schema: saved.schema }
          : item
      );
      this._dirty = false;
      this._status = {
        kind: "success",
        text: `Saved ${entry.title}${entry.entity_id ? ` (${entry.entity_id})` : ""}.`,
      };
    } catch (err) {
      this._status = {
        kind: "error",
        text:
          err instanceof Error
            ? err.message
            : "Failed to save State Machine configuration",
      };
    } finally {
      this._saving = false;
    }
  }

  render() {
    const errorCount = (this._syntaxError ? 1 : 0) + this._issues.length;
    const isValid = errorCount === 0 && this._parsedConfig !== null;
    const selected = this._selectedEntry();

    return html`
      <div class="page">
        ${this._status
          ? html`<div class="status-banner ${this._status.kind}">
              ${this._status.text}
            </div>`
          : nothing}

        <div class="header-card">
          <div class="toolbar">
            <div class="toolbar-left">
              <h1 class="title">State Machine Editor</h1>

              ${this._entries.length > 0
                ? html`
                    <select
                      aria-label="Select State Machine helper"
                      .value=${this._selectedEntryId}
                      @change=${this._onEntrySelected}
                    >
                      ${this._entries.map(
                        (entry) => html`
                          <option value=${entry.entry_id}>
                            ${entry.title}${entry.entity_id
                              ? ` (${entry.entity_id})`
                              : ""}
                          </option>
                        `
                      )}
                    </select>

                    <div class="segmented" role="group" aria-label="Editor format">
                      <button
                        class=${this._format === "yaml" ? "active" : ""}
                        @click=${() => this._onFormatChange("yaml")}
                      >
                        YAML
                      </button>
                      <button
                        class=${this._format === "json" ? "active" : ""}
                        @click=${() => this._onFormatChange("json")}
                      >
                        JSON
                      </button>
                    </div>

                    <span class="badge ${isValid ? "valid" : "invalid"}">
                      ${isValid
                        ? "Valid schema"
                        : `${errorCount} error${errorCount === 1 ? "" : "s"}`}
                    </span>
                  `
                : nothing}
            </div>

            <div class="toolbar-right">
              <button
                class="btn"
                ?disabled=${this._loading || this._reloading || this._saving}
                @click=${() => void this._loadEntries()}
              >
                Reload
              </button>
              <button
                class="btn primary"
                ?disabled=${!selected || !isValid || !this._dirty || this._saving}
                @click=${() => void this._onSave()}
              >
                ${this._saving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>

          <div class="hint-bar">
            <span>
              Create new State Machine helpers under Settings -> Devices &amp;
              Services -> Helpers.
            </span>
            <span>Live validation powered by fsm.schema.json</span>
          </div>
        </div>

        <div class="workspace-card">
          ${this._loading
            ? html`<div class="empty-state">Loading State Machine helpers...</div>`
            : this._entries.length === 0
              ? html`<div class="empty-state">
                  No State Machine helpers configured yet. Create one in Settings
                  -> Devices &amp; Services -> Helpers first.
                </div>`
              : html`
                  <div class="split">
                    <div class="pane">
                      <div class="pane-header">
                        <span>Configuration (${this._format.toUpperCase()})</span>
                        <span>${this._dirty ? "Unsaved changes" : "Saved"}</span>
                      </div>
                      <div id="editor-host" class="editor-host"></div>
                      <div class="problems">
                        <strong>Problems (${errorCount})</strong>
                        ${this._syntaxError
                          ? html`<div class="problem-item">
                              Syntax: ${this._syntaxError}
                            </div>`
                          : nothing}
                        ${this._issues.map(
                          (issue) => html`
                            <div class="problem-item">
                              ${issue.path}: ${issue.message}
                            </div>
                          `
                        )}
                        ${errorCount === 0
                          ? html`<div>No schema issues detected.</div>`
                          : nothing}
                      </div>
                    </div>

                    <div class="pane">
                      <div class="pane-header">
                        <span>State Diagram (Read-Only Preview)</span>
                        <span>
                          ${selected?.entity_id ?? selected?.title ?? ""}
                        </span>
                      </div>
                      <div class="diagram-wrap">
                        ${unsafeHTML(renderStateDiagramSvg(this._parsedConfig))}
                      </div>
                      <div class="diagram-footer">
                        <span>
                          ${this._parsedConfig
                            ? `${this._parsedConfig.states.length} states • ${this._parsedConfig.transitions.length} transitions • ${Object.keys(this._parsedConfig.timeouts).length} timeouts`
                            : "Diagram paused until schema is valid"}
                        </span>
                        <span>Solid = trigger • Dashed = timeout</span>
                      </div>
                    </div>
                  </div>
                `}
        </div>
      </div>
    `;
  }
}

if (!customElements.get("state-machine-panel")) {
  customElements.define("state-machine-panel", StateMachinePanel);
}
