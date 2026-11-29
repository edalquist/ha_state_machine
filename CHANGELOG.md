# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.2.0](https://github.com/edalquist/ha_state_machine/compare/2.1.0...2.2.0) (2026-11-29)


### Added

* add custom config panel with live JSON Schema editor and diagram ([b956483](https://github.com/edalquist/ha_state_machine/commit/b956483e0569afefd58afe2411a6c7bab95cf037))
* add State Machine Editor panel with live JSON Schema validation and state diagram ([815f89c](https://github.com/edalquist/ha_state_machine/commit/815f89cfebdc156494576cbfb9f8c9461496555a))
* link to State Machine Editor panel from config and options dialogs ([a03f9f7](https://github.com/edalquist/ha_state_machine/commit/a03f9f7748bd5ebc52185b0f55f2e0e4e1822f29))
* report detailed multi-error FSM schema validation and add JSON Schema ([ebc4686](https://github.com/edalquist/ha_state_machine/commit/ebc46866c75841812ee90a2a8b8fe5649b44e40b))
* report detailed multi-error FSM schema validation and add JSON Schema ([a84ab98](https://github.com/edalquist/ha_state_machine/commit/a84ab988945f26260d52e8efc01e975c74aab1c1))


### Fixed

* **deps:** update js-yaml to v5 and vite to v8 ([f37bc55](https://github.com/edalquist/ha_state_machine/commit/f37bc55ec7bf1dc02dc7ce16bc5f5ad870f48c62))
* **deps:** update js-yaml to v5 and vite to v8 ([7d13e78](https://github.com/edalquist/ha_state_machine/commit/7d13e7884a1722cd4aa0a4d9014f7909946ee8c2))
* ensure HA 2025.10+ panel compatibility and set HACS version floor ([b2439c9](https://github.com/edalquist/ha_state_machine/commit/b2439c99c3fc2457209405a192169374aa87399d))
* resolve Lit reactive property shadowing and add panel sidebar entry ([0a9a909](https://github.com/edalquist/ha_state_machine/commit/0a9a909329b544dd74b29a4afb6a13ac671dba2e))
* serialize custom panel registration across concurrent entry setups ([36a4981](https://github.com/edalquist/ha_state_machine/commit/36a498171f6b535b856c52a2fbcbf0a6793ac24d))
* update State Machine Editor hint text in create flow ([f0980cf](https://github.com/edalquist/ha_state_machine/commit/f0980cfd2c973d06b54bf8f2d6d04534aca99650))
* use high-contrast theme-aware CodeMirror syntax colors ([647decd](https://github.com/edalquist/ha_state_machine/commit/647decdd2ff37820a57964d5b784b5a67b4d476c))

## [2.1.0](https://github.com/edalquist/ha_state_machine/compare/2.0.1...2.1.0) (2026-11-28)


### Added

* pure-Python FSM engine, wildcard transitions, and configuration docs ([035b6f6](https://github.com/edalquist/ha_state_machine/commit/035b6f6c5b48a407d93cec39599ab1fe8ad4f339))
* support wildcard "*" source-state transitions ([33c950e](https://github.com/edalquist/ha_state_machine/commit/33c950e12a7e0883e1a336bd2e29478c42c8616d))


### Fixed

* replace pytransitions with pure-Python FSM engine ([9eea50a](https://github.com/edalquist/ha_state_machine/commit/9eea50a44e384ae8d164c5305adc31a43dc1a8e8))

## [2.0.1] - 2026-11-28

### Fixed
- **Explicitly ignored triggers (`""` and `null`)**: Fixed v1 -> v2 migration and schema validation rejecting empty-string (`""`) or `null` trigger destinations (#14). Triggers mapped to `""` or `null` are registered as valid FSM triggers and silently ignored in that state without changing state, updating `previous_state`, or resetting active timeouts.

## [2.0.0] - 2026-11-17

### Breaking Changes
- **Disabled implicit `to_<STATE>` auto-transitions (`auto_transitions=False`)**: Automations can no longer trigger unconfigured `to_<STATE>` jumps via `state_machine.trigger`. Use `state_machine.set_state` for explicit manual overrides or resets.
- **Validation error types**: Calling `state_machine.trigger` or `state_machine.set_state` with an undefined trigger or invalid state now raises `ServiceValidationError` instead of `MachineError`.
- **Config entry v1 -> v2 migration**: Existing v1 entries (`schema_json` string) migrate automatically to v2 (`schema` mapping) on startup. Downgrading back to v1.x after migration is not supported without restoring a Home Assistant backup.

### Added
- **YAML & JSON Schema Editor**: Replaced the plain multiline JSON field with Home Assistant's syntax-highlighted `ObjectSelector` editor (supporting both YAML and JSON) and empty-name validation.
- **`state_machine.set_state` Action**: Force any valid state on a State Machine entity, updating `previous_state` and scheduling/cancelling state timeouts accordingly.
- **`SensorDeviceClass.ENUM` & State Attributes**: Exposes all configured states as `options` for Automation UI dropdowns, plus `available_triggers`, `previous_state`, and `timeout_at` attributes.
- **Persistent State & Timeout Deadlines**: Inherits from `RestoreEntity` and persists `previous_state` and active `timeout_at` deadlines via `ExtraStoredData`, resuming remaining duration or transitioning immediately if expired while offline.
- **Logbook Attribution & Local Brand Icons**: Emits `state_machine_timeout` bus events with fresh `Context` attribution and includes local brand PNG icons (`custom_components/state_machine/brand/`).

### Fixed
- **Event-Loop Timeouts**: Replaced `pytransitions` `threading.Timer` timeouts with Home Assistant event-loop `async_call_later` scheduling, fixing thread-safety races, initial-state timeouts never starting, and dangling timers on reload/unload/shutdown.
- **Options Flow Error Crash**: Fixed `OptionsFlowHandler` rendering `step_id="user"` on validation failure; updated to native `OptionsFlow.config_entry` and `ConfigFlowResult`.
- **Terminal States & Timeout Key Handling**: Fixed sink/terminal states omitted from `transitions` keys crashing at runtime, stopped registering `"timeout"` as a callable transition with a `dict` destination, and added strict schema validation.
- **Dependency & CI Tooling**: Updated `transitions` to `0.9.3`, aligned metadata with `hassfest` and HACS, and added `pytest`, `ruff`, `mypy`, `hassfest`, and HACS GitHub Actions workflows.

## [1.0.2] - 2024-11-16

### Changed
- Initial 1.x Home Assistant custom component releases (`1.0.0`, `1.0.1`, `1.0.2`).
