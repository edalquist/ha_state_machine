"""Finite State Machine domain model, validation, and runtime."""

from __future__ import annotations

import math
from collections.abc import Sequence
from dataclasses import dataclass
from typing import Any, Final

WILDCARD_STATE: Final = "*"

DEFAULT_FSM_SCHEMA: dict[str, Any] = {
    "state": {"status": "IDLE"},
    "transitions": {
        "IDLE": {"start": "ACTIVE"},
        "ACTIVE": {
            "stop": "IDLE",
            "timeout": {"after": 60, "to": "IDLE"},
        },
    },
}


@dataclass(frozen=True)
class FsmValidationIssue:
    """A single validation error found in an FSM schema."""

    error_key: str
    path: str
    message: str


def format_validation_issues(issues: Sequence[FsmValidationIssue]) -> str:
    """Format validation issues as a Markdown bullet list for flow UIs."""
    if not issues:
        return ""
    lines = "\n".join(f"- `{issue.path}`: {issue.message}" for issue in issues)
    return f"\n\n**Validation issues:**\n{lines}"


class FsmValidationError(Exception):
    """Raised when an FSM configuration schema fails validation."""

    def __init__(
        self,
        error_key: str,
        message: str,
        issues: tuple[FsmValidationIssue, ...] = (),
    ) -> None:
        """Initialize validation error with a translation error key and issues."""
        super().__init__(message)
        self.error_key = error_key
        self.issues = issues or (
            FsmValidationIssue(error_key=error_key, path="$", message=message),
        )


@dataclass(frozen=True)
class TimeoutSpec:
    """Timeout configuration for a state."""

    after: float
    dest: str


@dataclass(frozen=True)
class FsmConfig:
    """Validated Finite State Machine configuration."""

    initial: str
    states: list[str]
    transitions: list[dict[str, str]]
    timeouts: dict[str, TimeoutSpec]
    user_triggers: frozenset[str]


def parse_fsm_schema(schema: Any) -> FsmConfig:
    """Validate and parse an FSM schema mapping into an FsmConfig."""
    if not isinstance(schema, dict):
        msg = "Schema must be a JSON/YAML object"
        raise FsmValidationError(
            "invalid_schema",
            msg,
            (FsmValidationIssue(error_key="invalid_schema", path="$", message=msg),),
        )

    issues: list[FsmValidationIssue] = []
    initial: str | None = None

    state_obj = schema.get("state")
    if not isinstance(state_obj, dict):
        issues.append(
            FsmValidationIssue(
                error_key="no_state_or_status",
                path="state",
                message="Schema does not have a valid 'state' mapping",
            )
        )
    else:
        raw_initial = state_obj.get("status")
        if not isinstance(raw_initial, str) or not raw_initial.strip():
            issues.append(
                FsmValidationIssue(
                    error_key="no_state_or_status",
                    path="state.status",
                    message="Schema does not specify a non-empty 'state.status'",
                )
            )
        elif raw_initial == WILDCARD_STATE:
            issues.append(
                FsmValidationIssue(
                    error_key="no_state_or_status",
                    path="state.status",
                    message="Initial 'state.status' cannot be wildcard '*'",
                )
            )
        else:
            initial = raw_initial

    discovered_states: dict[str, None] = {}
    transitions: list[dict[str, str]] = []
    timeouts: dict[str, TimeoutSpec] = {}
    user_triggers: set[str] = set()
    wildcard_transitions: dict[str, str] = {}
    explicit_overrides: set[tuple[str, str]] = set()

    transitions_obj = schema.get("transitions")
    if not isinstance(transitions_obj, dict) or not transitions_obj:
        issues.append(
            FsmValidationIssue(
                error_key="no_transitions",
                path="transitions",
                message="Schema must define a non-empty 'transitions' mapping",
            )
        )
    else:
        if initial is not None and initial not in transitions_obj:
            discovered_states[initial] = None

        for source_state, triggers in transitions_obj.items():
            if not isinstance(source_state, str) or not source_state.strip():
                issues.append(
                    FsmValidationIssue(
                        error_key="invalid_transitions",
                        path=f"transitions.{source_state!r}",
                        message=(
                            f"State name {source_state!r} under 'transitions' "
                            "must be a non-empty string"
                        ),
                    )
                )
                continue

            if not isinstance(triggers, dict):
                issues.append(
                    FsmValidationIssue(
                        error_key="invalid_transitions",
                        path=f"transitions.{source_state}",
                        message=(
                            f"Transitions for state {source_state!r} must be a mapping"
                        ),
                    )
                )
                continue

            is_wildcard = source_state == WILDCARD_STATE
            if not is_wildcard:
                discovered_states[source_state] = None

            for trigger_name, target in triggers.items():
                if not isinstance(trigger_name, str) or not trigger_name.strip():
                    issues.append(
                        FsmValidationIssue(
                            error_key="invalid_transitions",
                            path=f"transitions.{source_state}.{trigger_name!r}",
                            message=(
                                f"Trigger name {trigger_name!r} in state "
                                f"{source_state!r} must be a non-empty string"
                            ),
                        )
                    )
                    continue

                if trigger_name == "timeout":
                    if is_wildcard:
                        issues.append(
                            FsmValidationIssue(
                                error_key="invalid_timeout",
                                path="transitions.*.timeout",
                                message=(
                                    "Timeout is not supported on wildcard '*' "
                                    "transitions"
                                ),
                            )
                        )
                        continue
                    if not isinstance(target, dict):
                        issues.append(
                            FsmValidationIssue(
                                error_key="invalid_timeout",
                                path=f"transitions.{source_state}.timeout",
                                message=(
                                    f"Timeout in state {source_state!r} must be a "
                                    "mapping with 'after' and 'to'"
                                ),
                            )
                        )
                        continue

                    after = target.get("after")
                    after_valid = (
                        not isinstance(after, bool)
                        and isinstance(after, (int, float))
                        and math.isfinite(after)
                        and after > 0
                    )
                    if not after_valid:
                        issues.append(
                            FsmValidationIssue(
                                error_key="invalid_timeout",
                                path=f"transitions.{source_state}.timeout.after",
                                message=(
                                    f"Timeout 'after' in state {source_state!r} "
                                    f"must be a positive number (got {after!r})"
                                ),
                            )
                        )

                    dest = target.get("to")
                    dest_valid = (
                        isinstance(dest, str)
                        and bool(dest.strip())
                        and dest != WILDCARD_STATE
                    )
                    if not dest_valid:
                        issues.append(
                            FsmValidationIssue(
                                error_key="invalid_timeout",
                                path=f"transitions.{source_state}.timeout.to",
                                message=(
                                    f"Timeout 'to' in state {source_state!r} must be "
                                    "a non-empty, non-wildcard string "
                                    f"(got {dest!r})"
                                ),
                            )
                        )

                    if after_valid and dest_valid:
                        assert isinstance(after, (int, float))
                        assert isinstance(dest, str)
                        timeouts[source_state] = TimeoutSpec(
                            after=float(after), dest=dest
                        )
                        discovered_states[dest] = None
                    continue

                if target is None or (isinstance(target, str) and not target.strip()):
                    user_triggers.add(trigger_name)
                    if not is_wildcard:
                        explicit_overrides.add((source_state, trigger_name))
                    continue

                if not isinstance(target, str) or target == WILDCARD_STATE:
                    issues.append(
                        FsmValidationIssue(
                            error_key="invalid_transitions",
                            path=f"transitions.{source_state}.{trigger_name}",
                            message=(
                                f"Destination for trigger {trigger_name!r} in state "
                                f"{source_state!r} must be a non-wildcard state name, "
                                f"empty string, or null (got {target!r})"
                            ),
                        )
                    )
                    continue

                user_triggers.add(trigger_name)
                discovered_states[target] = None
                if is_wildcard:
                    wildcard_transitions[trigger_name] = target
                else:
                    transitions.append(
                        {
                            "trigger": trigger_name,
                            "source": source_state,
                            "dest": target,
                        }
                    )
                    explicit_overrides.add((source_state, trigger_name))

        for source_state in discovered_states:
            for trigger_name, target in wildcard_transitions.items():
                if (source_state, trigger_name) in explicit_overrides:
                    continue
                transitions.append(
                    {
                        "trigger": trigger_name,
                        "source": source_state,
                        "dest": target,
                    }
                )

        if (
            not transitions
            and not timeouts
            and not any(issue.path.startswith("transitions") for issue in issues)
        ):
            issues.append(
                FsmValidationIssue(
                    error_key="no_transitions",
                    path="transitions",
                    message="Schema must define at least one transition or timeout",
                )
            )

    if issues:
        summary = (
            issues[0].message
            if len(issues) == 1
            else "; ".join(issue.message for issue in issues)
        )
        raise FsmValidationError(issues[0].error_key, summary, tuple(issues))

    assert initial is not None
    return FsmConfig(
        initial=initial,
        states=list(discovered_states),
        transitions=transitions,
        timeouts=timeouts,
        user_triggers=frozenset(user_triggers),
    )


class StateMachine:
    """Pure-Python Finite State Machine runtime."""

    def __init__(self, fsm_config: FsmConfig) -> None:
        """Initialize the state machine from a validated configuration."""
        self._fsm_config = fsm_config
        self.state: str = fsm_config.initial
        self.states: dict[str, str] = {s: s for s in fsm_config.states}
        self._transition_map: dict[str, dict[str, str]] = {}
        for transition in fsm_config.transitions:
            source = transition["source"]
            trigger_name = transition["trigger"]
            dest = transition["dest"]
            self._transition_map.setdefault(source, {})[trigger_name] = dest

    def set_state(self, state: str) -> None:
        """Force the state machine into a valid state."""
        if state not in self.states:
            raise ValueError(f"Unknown state: {state!r}")
        self.state = state

    def has_trigger(self, trigger: str) -> bool:
        """Return whether the trigger is defined in the FSM configuration."""
        return trigger in self._fsm_config.user_triggers

    def may_trigger(self, trigger: str) -> bool:
        """Return whether the trigger is valid from the current state."""
        return trigger in self._transition_map.get(self.state, {})

    def trigger(self, trigger: str) -> bool:
        """Execute a trigger if valid from the current state."""
        dest = self._transition_map.get(self.state, {}).get(trigger)
        if dest is None:
            return False
        self.state = dest
        return True

    def available_triggers(self) -> list[str]:
        """Return sorted triggers valid from the current state."""
        return sorted(self._transition_map.get(self.state, ()))

    def get_timeout(self, state: str | None = None) -> TimeoutSpec | None:
        """Return the timeout specification for the given or current state."""
        return self._fsm_config.timeouts.get(self.state if state is None else state)
