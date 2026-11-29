"""Tests for the State Machine custom config panel and WebSocket API."""

from __future__ import annotations

import asyncio
from pathlib import Path
from typing import Any

from homeassistant.components import frontend
from homeassistant.core import HomeAssistant
from pytest_homeassistant.common import MockConfigEntry
from pytest_homeassistant.typing import WebSocketGenerator

from custom_components.state_machine.const import CONF_SCHEMA, DOMAIN
from custom_components.state_machine.panel import _compute_bundle_hash

from .conftest import DRYER_SCHEMA, TERMINAL_SCHEMA


async def _setup_entry(
    hass: HomeAssistant,
    *,
    entry_id: str,
    title: str,
    schema: dict[str, Any],
) -> MockConfigEntry:
    """Create and set up a v2 State Machine config entry."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        version=2,
        minor_version=1,
        entry_id=entry_id,
        title=title,
        data={},
        options={CONF_SCHEMA: schema},
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def test_panel_registration_and_lifecycle(hass: HomeAssistant) -> None:
    """Test panel registers on first setup and unregisters after last unload."""
    entry1 = await _setup_entry(
        hass, entry_id="entry-1", title="Dryer", schema=DRYER_SCHEMA
    )
    entry2 = await _setup_entry(
        hass, entry_id="entry-2", title="Washer", schema=TERMINAL_SCHEMA
    )

    panels = hass.data.get(frontend.DATA_PANELS, {})
    assert DOMAIN in panels
    panel = panels[DOMAIN]
    assert panel.config_panel_domain == DOMAIN
    assert panel.sidebar_title == "State Machines"
    assert panel.sidebar_icon == "mdi:state-machine"
    assert panel.require_admin is True
    assert panel.config is not None
    assert panel.config["_panel_custom"]["name"] == "state-machine-panel"

    # Unloading one entry keeps the panel registered for the remaining entry
    assert await hass.config_entries.async_unload(entry1.entry_id)
    await hass.async_block_till_done()
    assert DOMAIN in hass.data.get(frontend.DATA_PANELS, {})

    # Unloading the last loaded entry removes the panel
    assert await hass.config_entries.async_unload(entry2.entry_id)
    await hass.async_block_till_done()
    assert DOMAIN not in hass.data.get(frontend.DATA_PANELS, {})


async def test_concurrent_setup_registers_panel_once(hass: HomeAssistant) -> None:
    """Test concurrent config entry setups serialize panel registration cleanly."""
    entry1 = MockConfigEntry(
        domain=DOMAIN,
        version=2,
        minor_version=1,
        entry_id="concurrent-1",
        title="Test 1",
        data={},
        options={CONF_SCHEMA: DRYER_SCHEMA},
    )
    entry2 = MockConfigEntry(
        domain=DOMAIN,
        version=2,
        minor_version=1,
        entry_id="concurrent-2",
        title="Test 2",
        data={},
        options={CONF_SCHEMA: TERMINAL_SCHEMA},
    )
    entry1.add_to_hass(hass)
    entry2.add_to_hass(hass)

    results = await asyncio.gather(
        hass.config_entries.async_setup(entry1.entry_id),
        hass.config_entries.async_setup(entry2.entry_id),
    )
    await hass.async_block_till_done()

    assert results == [True, True]
    assert DOMAIN in hass.data.get(frontend.DATA_PANELS, {})


async def test_ws_list_entries_and_save_schema(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """Test listing entries and saving/validating schemas over WebSocket."""
    dryer = await _setup_entry(
        hass, entry_id="entry-1", title="Dryer", schema=DRYER_SCHEMA
    )
    await _setup_entry(hass, entry_id="entry-2", title="Washer", schema=TERMINAL_SCHEMA)
    other_entry = MockConfigEntry(
        domain="other_domain",
        entry_id="other-1",
        title="Other",
        data={},
    )
    other_entry.add_to_hass(hass)

    client = await hass_ws_client(hass)

    await client.send_json_auto_id({"type": "state_machine/list_entries"})
    list_msg = await client.receive_json()
    assert list_msg["success"] is True
    entries = {item["entry_id"]: item for item in list_msg["result"]["entries"]}
    assert set(entries) == {"entry-1", "entry-2"}
    assert entries["entry-1"] == {
        "entry_id": "entry-1",
        "title": "Dryer",
        "entity_id": "sensor.dryer",
        "schema": DRYER_SCHEMA,
    }
    assert entries["entry-2"]["entity_id"] == "sensor.washer"

    # Invalid schema returns error_key and preserves existing options
    await client.send_json_auto_id(
        {
            "type": "state_machine/save_schema",
            "entry_id": dryer.entry_id,
            "schema": {"state": {"status": "*"}, "transitions": {}},
        }
    )
    err_msg = await client.receive_json()
    assert err_msg["success"] is False
    assert err_msg["error"]["code"] == "no_state_or_status"
    assert dryer.options == {CONF_SCHEMA: DRYER_SCHEMA}

    # Unknown or non-state_machine entry returns not_found
    for bad_id in ("missing-entry", other_entry.entry_id):
        await client.send_json_auto_id(
            {
                "type": "state_machine/save_schema",
                "entry_id": bad_id,
                "schema": TERMINAL_SCHEMA,
            }
        )
        not_found_msg = await client.receive_json()
        assert not_found_msg["success"] is False
        assert not_found_msg["error"]["code"] == "not_found"

    # Valid schema updates options and reloads sensor entity
    await client.send_json_auto_id(
        {
            "type": "state_machine/save_schema",
            "entry_id": dryer.entry_id,
            "schema": TERMINAL_SCHEMA,
        }
    )
    save_msg = await client.receive_json()
    assert save_msg["success"] is True
    assert save_msg["result"] == {
        "entry_id": dryer.entry_id,
        "schema": TERMINAL_SCHEMA,
    }
    assert dryer.options == {CONF_SCHEMA: TERMINAL_SCHEMA}

    await hass.async_block_till_done()
    state = hass.states.get("sensor.dryer")
    assert state is not None
    assert state.state == "READY"


async def test_ws_commands_require_admin(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
) -> None:
    """Test non-admin users cannot list or save State Machine schemas."""
    entry = await _setup_entry(
        hass, entry_id="entry-1", title="Dryer", schema=DRYER_SCHEMA
    )
    client = await hass_ws_client(hass, hass_read_only_access_token)

    await client.send_json_auto_id({"type": "state_machine/list_entries"})
    list_msg = await client.receive_json()
    assert list_msg["success"] is False
    assert list_msg["error"]["code"] == "unauthorized"

    await client.send_json_auto_id(
        {
            "type": "state_machine/save_schema",
            "entry_id": entry.entry_id,
            "schema": TERMINAL_SCHEMA,
        }
    )
    save_msg = await client.receive_json()
    assert save_msg["success"] is False
    assert save_msg["error"]["code"] == "unauthorized"


def test_compute_bundle_hash(tmp_path: Path) -> None:
    """Test bundle hash computation for present and missing files."""
    missing = tmp_path / "missing.js"
    assert _compute_bundle_hash(missing) == "dev"

    bundle = tmp_path / "bundle.js"
    bundle.write_text("console.log('fsm');", encoding="utf-8")
    digest = _compute_bundle_hash(bundle)
    assert len(digest) == 12
    assert digest == _compute_bundle_hash(bundle)
