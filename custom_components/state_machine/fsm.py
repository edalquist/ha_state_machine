"""Finite State Machine domain model, validation, and runtime."""

from __future__ import annotations

import math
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


class FsmValidationError(Exception):
    """Raised when an FSM configuration schema fails validation."""

    def __init__(self, error_key: str, message: str) -> None:
        """Initialize validation error with a translation error key."""
        super().__init__(message)
        self.error_key = error_key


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
        raise FsmValidationError("invalid_schema", "Schema must be a JSON/YAML object")

    state_obj = schema.get("state")
    if not isinstance(state_obj, dict):
        raise FsmValidationError(
            "no_state_or_status", "Schema does not have a valid 'state' mapping"
        )

    initial = state_obj.get("status")
    if not isinstance(initial, str) or not initial.strip():
        raise FsmValidationError(
            "no_state_or_status", "Schema does not specify a non-empty 'state.status'"
        )
    if initial == WILDCARD_STATE:
        raise FsmValidationError(
            "no_state_or_status", "Initial 'state.status' cannot be wildcard '*'"
        )

    transitions_obj = schema.get("transitions")
    if not isinstance(transitions_obj, dict) or not transitions_obj:
        raise FsmValidationError(
            "no_transitions", "Schema must define a non-empty 'transitions' mapping"
        )

    discovered_states: dict[str, None] = {}
    if initial not in transitions_obj:
        discovered_states[initial] = None

    transitions: list[dict[str, str]] = []
    timeouts: dict[str, TimeoutSpec] = {}
    user_triggers: set[str] = set()
    wildcard_transitions: dict[str, str] = {}
    explicit_overrides: set[tuple[str, str]] = set()

    for source_state, triggers in transitions_obj.items():
        if (
            not isinstance(source_state, str)
            or not source_state.strip()
            or not isinstance(triggers, dict)
        ):
            raise FsmValidationError(
                "invalid_transitions",
                f"Transitions for state {source_state!r} must be a mapping",
            )

        is_wildcard = source_state == WILDCARD_STATE
        if not is_wildcard:
            discovered_states[source_state] = None

        for trigger_name, target in triggers.items():
            if not isinstance(trigger_name, str) or not trigger_name.strip():
                raise FsmValidationError(
                    "invalid_transitions",
                    (
                        f"Trigger name {trigger_name!r} in state {source_state!r} "
                        "must be a non-empty string"
                    ),
                )

            if trigger_name == "timeout":
                if is_wildcard:
                    raise FsmValidationError(
                        "invalid_timeout",
                        "Timeout is not supported on wildcard '*' transitions",
                    )
                if not isinstance(target, dict):
                    raise FsmValidationError(
                        "invalid_timeout",
                        (
                            f"Timeout in state {source_state!r} must be a mapping "
                            "with 'after' and 'to'"
                        ),
                    )
                after = target.get("after")
                dest = target.get("to")
                if (
                    isinstance(after, bool)
                    or not isinstance(after, (int, float))
                    or not math.isfinite(after)
                    or after <= 0
                    or not isinstance(dest, str)
                    or not dest.strip()
                    or dest == WILDCARD_STATE
                ):
                    raise FsmValidationError(
                        "invalid_timeout",
                        (
                            f"Timeout in state {source_state!r} requires positive "
                            "numeric 'after' and non-empty non-wildcard string 'to'"
                        ),
                    )
                timeouts[source_state] = TimeoutSpec(after=float(after), dest=dest)
                discovered_states[dest] = None
                continue

            if target is None or (isinstance(target, str) and not target.strip()):
                user_triggers.add(trigger_name)
                if not is_wildcard:
                    explicit_overrides.add((source_state, trigger_name))
                continue

            if not isinstance(target, str) or target == WILDCARD_STATE:
                raise FsmValidationError(
                    "invalid_transitions",
                    (
                        f"Destination for trigger {trigger_name!r} in state "
                        f"{source_state!r} must be a non-wildcard state name, "
                        "empty string, or null"
                    ),
                )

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

    if not transitions and not timeouts:
        raise FsmValidationError(
            "no_transitions", "Schema must define at least one transition or timeout"
        )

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
