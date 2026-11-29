"""Tests for the State Machine config and options flows."""

from __future__ import annotations

import json
from pathlib import Path
from unittest.mock import patch

from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant.common import MockConfigEntry

from custom_components.state_machine.const import CONF_NAME, CONF_SCHEMA, DOMAIN

from .conftest import DRYER_SCHEMA, TERMINAL_SCHEMA


async def test_user_flow_create_entry(hass: HomeAssistant) -> None:
    """Test creating a v2 config entry via the user config flow."""
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "user"
    assert result["errors"] == {}
    assert result["description_placeholders"] == {
        "editor_hint": (
            " Once created, you can also edit and preview it in the "
            "**State Machines** sidebar panel."
        ),
        "validation_details": "",
    }

    with patch(
        "custom_components.state_machine.async_setup_entry",
        return_value=True,
    ) as mock_setup:
        result2 = await hass.config_entries.flow.async_configure(
            result["flow_id"],
            {CONF_NAME: "Dryer", CONF_SCHEMA: DRYER_SCHEMA},
        )

    assert result2["type"] is FlowResultType.CREATE_ENTRY
    assert result2["title"] == "Dryer"
    assert result2["data"] == {}
    assert result2["options"] == {CONF_SCHEMA: DRYER_SCHEMA}
    assert result2["version"] == 2
    assert result2["minor_version"] == 1
    assert len(mock_setup.mock_calls) == 1

    # When an entry already exists, user flow links directly to the editor panel
    existing = MockConfigEntry(
        domain=DOMAIN,
        version=2,
        minor_version=1,
        title="Dryer",
        data={},
        options={CONF_SCHEMA: DRYER_SCHEMA},
    )
    existing.add_to_hass(hass)
    result_existing = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    assert result_existing["description_placeholders"] == {
        "editor_hint": (
            " You can view state machine graphs and edit existing helpers in the "
            "[State Machine Editor](/state_machine)."
        ),
        "validation_details": "",
    }


async def test_user_flow_validation_errors_and_recovery(hass: HomeAssistant) -> None:
    """Test user config flow surfaces validation errors and recovers cleanly."""
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )

    # Empty name + invalid schema
    result2 = await hass.config_entries.flow.async_configure(
        result["flow_id"],
        {CONF_NAME: "   ", CONF_SCHEMA: {"state": {"status": "IDLE"}}},
    )
    assert result2["type"] is FlowResultType.FORM
    assert result2["step_id"] == "user"
    assert result2["errors"] == {
        CONF_NAME: "invalid_name",
        CONF_SCHEMA: "no_transitions",
    }
    placeholders = result2["description_placeholders"]
    assert placeholders is not None
    assert "`transitions`" in placeholders["validation_details"]

    # Empty name + valid schema leaves validation_details empty
    result_name_only = await hass.config_entries.flow.async_configure(
        result2["flow_id"],
        {CONF_NAME: "   ", CONF_SCHEMA: TERMINAL_SCHEMA},
    )
    assert result_name_only["type"] is FlowResultType.FORM
    assert result_name_only["errors"] == {CONF_NAME: "invalid_name"}
    assert result_name_only["description_placeholders"] is not None
    assert result_name_only["description_placeholders"]["validation_details"] == ""

    # Multi-error schema lists all offending paths
    result_multi = await hass.config_entries.flow.async_configure(
        result_name_only["flow_id"],
        {
            CONF_NAME: "Washer",
            CONF_SCHEMA: {
                "state": {"status": "*"},
                "transitions": {"A": {"timeout": {"after": -1, "to": ""}}},
            },
        },
    )
    assert result_multi["type"] is FlowResultType.FORM
    assert result_multi["errors"] == {CONF_SCHEMA: "no_state_or_status"}
    multi_placeholders = result_multi["description_placeholders"]
    assert multi_placeholders is not None
    multi_details = multi_placeholders["validation_details"]
    assert "`state.status`" in multi_details
    assert "`transitions.A.timeout.after`" in multi_details
    assert "`transitions.A.timeout.to`" in multi_details

    with patch(
        "custom_components.state_machine.async_setup_entry",
        return_value=True,
    ):
        result3 = await hass.config_entries.flow.async_configure(
            result_multi["flow_id"],
            {CONF_NAME: "Washer", CONF_SCHEMA: TERMINAL_SCHEMA},
        )

    assert result3["type"] is FlowResultType.CREATE_ENTRY
    assert result3["title"] == "Washer"
    assert result3["options"] == {CONF_SCHEMA: TERMINAL_SCHEMA}


async def test_options_flow_update_and_error_recovery(hass: HomeAssistant) -> None:
    """Test options flow stays on step_id='init' on error and saves on recovery."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        version=2,
        minor_version=1,
        title="Dryer",
        data={},
        options={CONF_SCHEMA: DRYER_SCHEMA},
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    result = await hass.config_entries.options.async_init(entry.entry_id)
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "init"
    assert result["description_placeholders"] == {
        "editor_url": f"/state_machine?entry_id={entry.entry_id}",
        "validation_details": "",
    }

    # Regression test: invalid schema must return step_id="init", NOT "user"
    result_err = await hass.config_entries.options.async_configure(
        result["flow_id"],
        user_input={
            CONF_SCHEMA: {
                "state": {"status": "IDLE"},
                "transitions": {
                    "IDLE": {"timeout": {"after": -1, "to": "*"}},
                },
            }
        },
    )
    assert result_err["type"] is FlowResultType.FORM
    assert result_err["step_id"] == "init"
    assert result_err["errors"] == {CONF_SCHEMA: "invalid_timeout"}
    err_placeholders = result_err["description_placeholders"]
    assert err_placeholders is not None
    err_details = err_placeholders["validation_details"]
    assert "`transitions.IDLE.timeout.after`" in err_details
    assert "`transitions.IDLE.timeout.to`" in err_details

    # Submitting valid schema after error must succeed cleanly
    result_ok = await hass.config_entries.options.async_configure(
        result_err["flow_id"],
        user_input={CONF_SCHEMA: TERMINAL_SCHEMA},
    )
    assert result_ok["type"] is FlowResultType.CREATE_ENTRY
    assert entry.options == {CONF_SCHEMA: TERMINAL_SCHEMA}

    await hass.async_block_till_done()
    state = hass.states.get("sensor.dryer")
    assert state is not None
    assert state.state == "READY"


def test_strings_and_translations_match() -> None:
    """Test strings.json and translations/en.json stay synchronized."""
    component_dir = (
        Path(__file__).resolve().parent.parent / "custom_components" / "state_machine"
    )
    strings = json.loads((component_dir / "strings.json").read_text(encoding="utf-8"))
    en = json.loads(
        (component_dir / "translations" / "en.json").read_text(encoding="utf-8")
    )
    assert strings == en
    assert (
        strings["config"]["step"]["user"]["description"]
        == "Create a Finite State Machine helper sensor."
        "{editor_hint}{validation_details}"
    )
    assert (
        strings["options"]["step"]["init"]["description"]
        == "Update the Finite State Machine configuration here, or open it in the "
        "[State Machine Editor]({editor_url}) for live schema validation and a "
        "state diagram.{validation_details}"
    )
