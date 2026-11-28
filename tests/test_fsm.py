"""Unit tests for custom_components.state_machine.fsm."""

from __future__ import annotations

import json
import math
import re
from pathlib import Path
from typing import Any

import pytest

from custom_components.state_machine.fsm import (
    DEFAULT_FSM_SCHEMA,
    FsmValidationError,
    FsmValidationIssue,
    StateMachine,
    format_validation_issues,
    parse_fsm_schema,
)

from .conftest import DRYER_SCHEMA, TERMINAL_SCHEMA


def test_parse_valid_cyclic_schema() -> None:
    """Test parsing a cyclic FSM schema with timeouts."""
    cfg = parse_fsm_schema(DRYER_SCHEMA)

    assert cfg.initial == "IDLE"
    assert cfg.states == ["IDLE", "STARTING", "RUNNING", "STOPPING", "DONE"]
    assert "timeout" not in cfg.user_triggers
    assert cfg.user_triggers == frozenset({"above", "below", "middle", "pulse"})
    assert cfg.timeouts["STARTING"].after == 1.0
    assert cfg.timeouts["STARTING"].dest == "RUNNING"
    assert all(t["trigger"] != "timeout" for t in cfg.transitions)


def test_parse_default_schema() -> None:
    """Test that DEFAULT_FSM_SCHEMA itself parses cleanly."""
    cfg = parse_fsm_schema(DEFAULT_FSM_SCHEMA)
    assert cfg.initial == "IDLE"
    assert cfg.states == ["IDLE", "ACTIVE"]


def test_parse_terminal_implicit_and_explicit_states() -> None:
    """Test terminal sink states both omitted and explicitly empty."""
    cfg = parse_fsm_schema(TERMINAL_SCHEMA)
    assert cfg.states == ["READY", "PROCESSING", "COMPLETED", "FAILED"]

    explicit_cfg = parse_fsm_schema(
        {
            "state": {"status": "INIT"},
            "transitions": {
                "INIT": {"go": "END"},
                "END": {},
            },
        }
    )
    assert explicit_cfg.states == ["INIT", "END"]

    machine = StateMachine(explicit_cfg)
    assert machine.state == "INIT"
    assert machine.trigger("go") is True
    assert machine.state == "END"
    assert machine.available_triggers() == []


def test_parse_initial_not_in_transitions_keys() -> None:
    """Test initial state omitted from transitions keys is still registered."""
    cfg = parse_fsm_schema(
        {
            "state": {"status": "BOOT"},
            "transitions": {
                "RUNNING": {"stop": "STOPPED"},
            },
        }
    )
    assert cfg.states[0] == "BOOT"
    assert "STOPPED" in cfg.states
    machine = StateMachine(cfg)
    assert machine.state == "BOOT"


@pytest.mark.parametrize(
    ("bad_schema", "expected_key"),
    [
        (None, "invalid_schema"),
        (["not", "a", "dict"], "invalid_schema"),
        ("string", "invalid_schema"),
        ({}, "no_state_or_status"),
        ({"state": None, "transitions": {"A": {"go": "B"}}}, "no_state_or_status"),
        ({"state": {}, "transitions": {"A": {"go": "B"}}}, "no_state_or_status"),
        (
            {"state": {"status": "  "}, "transitions": {"A": {"go": "B"}}},
            "no_state_or_status",
        ),
        ({"state": {"status": "A"}}, "no_transitions"),
        ({"state": {"status": "A"}, "transitions": {}}, "no_transitions"),
        (
            {"state": {"status": "A"}, "transitions": {"A": {}}},
            "no_transitions",
        ),
        (
            {"state": {"status": "A"}, "transitions": {"A": "B"}},
            "invalid_transitions",
        ),
        (
            {"state": {"status": "A"}, "transitions": {"": {"go": "B"}}},
            "invalid_transitions",
        ),
        (
            {"state": {"status": "A"}, "transitions": {"A": {"": "B"}}},
            "invalid_transitions",
        ),
        (
            {"state": {"status": "A"}, "transitions": {"A": {"go": ""}}},
            "no_transitions",
        ),
        (
            {"state": {"status": "A"}, "transitions": {"A": {"go": None}}},
            "no_transitions",
        ),
        (
            {"state": {"status": "A"}, "transitions": {"A": {"go": 123}}},
            "invalid_transitions",
        ),
        (
            {"state": {"status": "A"}, "transitions": {"A": {"go": True}}},
            "invalid_transitions",
        ),
        (
            {"state": {"status": "A"}, "transitions": {"A": {"timeout": "B"}}},
            "invalid_timeout",
        ),
        (
            {
                "state": {"status": "A"},
                "transitions": {"A": {"timeout": {"after": 0, "to": "B"}}},
            },
            "invalid_timeout",
        ),
        (
            {
                "state": {"status": "A"},
                "transitions": {"A": {"timeout": {"after": -5, "to": "B"}}},
            },
            "invalid_timeout",
        ),
        (
            {
                "state": {"status": "A"},
                "transitions": {"A": {"timeout": {"after": True, "to": "B"}}},
            },
            "invalid_timeout",
        ),
        (
            {
                "state": {"status": "A"},
                "transitions": {"A": {"timeout": {"after": math.nan, "to": "B"}}},
            },
            "invalid_timeout",
        ),
        (
            {
                "state": {"status": "A"},
                "transitions": {"A": {"timeout": {"after": "5", "to": "B"}}},
            },
            "invalid_timeout",
        ),
        (
            {
                "state": {"status": "A"},
                "transitions": {"A": {"timeout": {"after": 5, "to": ""}}},
            },
            "invalid_timeout",
        ),
    ],
)
def test_parse_invalid_schemas(bad_schema: Any, expected_key: str) -> None:
    """Test invalid schemas raise FsmValidationError with expected keys."""
    with pytest.raises(FsmValidationError) as exc_info:
        parse_fsm_schema(bad_schema)
    assert exc_info.value.error_key == expected_key


def test_auto_transitions_and_timeout_trigger_disabled() -> None:
    """Test implicit to_<STATE> and literal timeout triggers are blocked."""
    cfg = parse_fsm_schema(DRYER_SCHEMA)
    machine = StateMachine(cfg)

    assert machine.has_trigger("above") is True
    assert machine.has_trigger("timeout") is False
    assert machine.has_trigger("to_DONE") is False
    assert machine.may_trigger("to_DONE") is False
    assert machine.may_trigger("timeout") is False
    assert machine.available_triggers() == ["above"]

    assert machine.trigger("to_DONE") is False
    assert machine.trigger("timeout") is False
    assert machine.state == "IDLE"


def test_set_state_and_self_transition() -> None:
    """Test StateMachine.set_state validation and reflexive transitions."""
    cfg = parse_fsm_schema(DRYER_SCHEMA)
    machine = StateMachine(cfg)

    machine.set_state("RUNNING")
    assert machine.state == "RUNNING"
    assert machine.may_trigger("pulse") is True
    assert machine.trigger("pulse") is True
    assert machine.state == "RUNNING"

    with pytest.raises(ValueError, match="Unknown state"):
        machine.set_state("BOGUS")


def test_parse_explicit_ignore_triggers() -> None:
    """Test empty strings and None act as explicit no-op/ignored triggers."""
    cfg = parse_fsm_schema(
        {
            "state": {"status": "IDLE"},
            "transitions": {
                "IDLE": {
                    "on": "STARTING",
                    "low": "",
                    "middle": "   ",
                    "unused": None,
                },
                "STARTING": {
                    "low": "IDLE",
                    "on": None,
                },
            },
        }
    )

    assert cfg.states == ["IDLE", "STARTING"]
    assert cfg.user_triggers == frozenset({"on", "low", "middle", "unused"})
    assert cfg.transitions == [
        {"trigger": "on", "source": "IDLE", "dest": "STARTING"},
        {"trigger": "low", "source": "STARTING", "dest": "IDLE"},
    ]

    machine = StateMachine(cfg)
    assert machine.has_trigger("on") is True
    assert machine.has_trigger("low") is True
    assert machine.has_trigger("middle") is True
    assert machine.has_trigger("unused") is True

    assert machine.may_trigger("on") is True
    assert machine.may_trigger("low") is False
    assert machine.may_trigger("middle") is False
    assert machine.may_trigger("unused") is False
    assert machine.available_triggers() == ["on"]

    assert machine.trigger("low") is False
    assert machine.trigger("unused") is False
    assert machine.state == "IDLE"

    assert machine.trigger("on") is True
    assert machine.state == "STARTING"
    assert machine.may_trigger("on") is False
    assert machine.may_trigger("low") is True
    assert machine.available_triggers() == ["low"]


def test_parse_wildcard_transitions_and_overrides() -> None:
    """Test '*' wildcard transitions, state overrides, and explicit ignores."""
    cfg = parse_fsm_schema(
        {
            "state": {"status": "OFF"},
            "transitions": {
                "*": {
                    "power_off": "OFF",
                    "fault": "ERROR",
                    "noop": None,
                },
                "OFF": {
                    "power_off": "",
                    "start": "RUNNING",
                },
                "RUNNING": {
                    "fault": "RECOVERING",
                    "finish": "DONE",
                },
            },
        }
    )

    assert "*" not in cfg.states
    assert cfg.states == ["OFF", "ERROR", "RUNNING", "RECOVERING", "DONE"]
    assert cfg.user_triggers == frozenset(
        {"power_off", "fault", "noop", "start", "finish"}
    )

    machine = StateMachine(cfg)
    assert machine.available_triggers() == ["fault", "start"]
    assert machine.may_trigger("power_off") is False
    assert machine.may_trigger("noop") is False

    # Move to RUNNING: state-specific 'fault' overrides '*' -> RECOVERING
    assert machine.trigger("start") is True
    assert machine.available_triggers() == ["fault", "finish", "power_off"]
    assert machine.trigger("fault") is True
    assert machine.state == "RECOVERING"

    # Terminal/implicit state RECOVERING inherits both '*' transitions
    assert machine.available_triggers() == ["fault", "power_off"]
    assert machine.trigger("power_off") is True
    assert machine.state == "OFF"

    # Terminal/implicit state DONE inherits '*' transitions
    machine.set_state("DONE")
    assert machine.available_triggers() == ["fault", "power_off"]
    assert machine.trigger("fault") is True
    assert machine.state == "ERROR"


def test_parse_wildcard_only_transitions() -> None:
    """Test schema with only initial state and '*' wildcard transitions."""
    cfg = parse_fsm_schema(
        {
            "state": {"status": "IDLE"},
            "transitions": {
                "*": {"reset": "IDLE", "panic": "FAULT"},
            },
        }
    )
    assert cfg.states == ["IDLE", "FAULT"]
    machine = StateMachine(cfg)
    assert machine.available_triggers() == ["panic", "reset"]
    assert machine.trigger("panic") is True
    assert machine.state == "FAULT"
    assert machine.trigger("reset") is True
    assert machine.state == "IDLE"


@pytest.mark.parametrize(
    ("bad_schema", "expected_key"),
    [
        (
            {"state": {"status": "*"}, "transitions": {"A": {"go": "B"}}},
            "no_state_or_status",
        ),
        (
            {"state": {"status": "A"}, "transitions": {"A": {"go": "*"}}},
            "invalid_transitions",
        ),
        (
            {"state": {"status": "A"}, "transitions": {"*": {"go": "*"}}},
            "invalid_transitions",
        ),
        (
            {
                "state": {"status": "A"},
                "transitions": {"A": {"timeout": {"after": 5, "to": "*"}}},
            },
            "invalid_timeout",
        ),
        (
            {
                "state": {"status": "A"},
                "transitions": {"*": {"timeout": {"after": 5, "to": "A"}}},
            },
            "invalid_timeout",
        ),
        (
            {"state": {"status": "A"}, "transitions": {"*": {"noop": ""}}},
            "no_transitions",
        ),
    ],
)
def test_parse_wildcard_invalid_schemas(bad_schema: Any, expected_key: str) -> None:
    """Test invalid wildcard usages raise FsmValidationError with expected keys."""
    with pytest.raises(FsmValidationError) as exc_info:
        parse_fsm_schema(bad_schema)
    assert exc_info.value.error_key == expected_key


def test_parse_collects_multiple_validation_issues() -> None:
    """Test parse_fsm_schema collects all schema issues in one pass."""
    bad_schema = {
        "state": {"status": "*"},
        "transitions": {
            "*": {"timeout": {"after": 5, "to": "A"}},
            "A": {
                "go": 123,
                "timeout": {"after": -2, "to": ""},
            },
        },
    }

    with pytest.raises(FsmValidationError) as exc_info:
        parse_fsm_schema(bad_schema)

    err = exc_info.value
    assert err.error_key == err.issues[0].error_key == "no_state_or_status"
    paths = [issue.path for issue in err.issues]
    assert paths == [
        "state.status",
        "transitions.*.timeout",
        "transitions.A.go",
        "transitions.A.timeout.after",
        "transitions.A.timeout.to",
    ]
    assert [issue.error_key for issue in err.issues] == [
        "no_state_or_status",
        "invalid_timeout",
        "invalid_transitions",
        "invalid_timeout",
        "invalid_timeout",
    ]


def test_invalid_transitions_do_not_emit_spurious_no_transitions() -> None:
    """Test failing transition entries do not also emit no_transitions."""
    with pytest.raises(FsmValidationError) as exc_info:
        parse_fsm_schema(
            {
                "state": {"status": "IDLE"},
                "transitions": {"IDLE": {"go": 42}},
            }
        )

    assert len(exc_info.value.issues) == 1
    assert exc_info.value.issues[0].error_key == "invalid_transitions"
    assert exc_info.value.issues[0].path == "transitions.IDLE.go"


def test_format_validation_issues() -> None:
    """Test formatting validation issues for empty and multi-issue lists."""
    assert format_validation_issues([]) == ""

    formatted = format_validation_issues(
        [
            FsmValidationIssue("no_state_or_status", "state.status", "Missing status"),
            FsmValidationIssue("invalid_timeout", "transitions.A.timeout.after", "Bad"),
        ]
    )
    assert formatted == (
        "\n\n**Validation issues:**\n"
        "- `state.status`: Missing status\n"
        "- `transitions.A.timeout.after`: Bad"
    )


def test_standalone_json_schema_file() -> None:
    """Test fsm.schema.json structure, regex patterns, and example validation."""
    root = Path(__file__).resolve().parent.parent
    schema = json.loads((root / "fsm.schema.json").read_text(encoding="utf-8"))

    assert schema["$schema"] == "https://json-schema.org/draft/2020-12/schema"
    assert schema["required"] == ["state", "transitions"]
    assert schema["additionalProperties"] is False

    state_pattern = re.compile(schema["$defs"]["stateName"]["pattern"])
    assert state_pattern.match("IDLE")
    assert state_pattern.match("step_1")
    assert not state_pattern.match("*")
    assert not state_pattern.match("   ")

    trigger_pattern = re.compile(
        next(
            iter(
                schema["properties"]["transitions"]["properties"]["*"][
                    "patternProperties"
                ]
            )
        )
    )
    assert trigger_pattern.match("start")
    assert not trigger_pattern.match("timeout")
    assert not trigger_pattern.match("   ")

    try:
        import jsonschema  # type: ignore[import-untyped]
    except ImportError:
        return

    example = json.loads((root / "example.json").read_text(encoding="utf-8"))
    jsonschema.validate(instance=example, schema=schema)
    jsonschema.validate(instance=DEFAULT_FSM_SCHEMA, schema=schema)
    jsonschema.validate(instance=DRYER_SCHEMA, schema=schema)
    jsonschema.validate(
        instance={
            "state": {"status": "OFF"},
            "transitions": {
                "*": {"power_off": "OFF"},
                "OFF": {"power_off": "", "reset": None, "start": "ON"},
            },
        },
        schema=schema,
    )

    for bad in (
        {"state": {"status": "*"}, "transitions": {"A": {"go": "B"}}},
        {
            "state": {"status": "A"},
            "transitions": {"*": {"timeout": {"after": 1, "to": "A"}}},
        },
        {
            "state": {"status": "A"},
            "transitions": {"A": {"timeout": {"after": 0, "to": "B"}}},
        },
    ):
        with pytest.raises(jsonschema.ValidationError):
            jsonschema.validate(instance=bad, schema=schema)
