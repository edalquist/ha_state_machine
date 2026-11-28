"""Custom configuration panel and WebSocket API for State Machine."""

from __future__ import annotations

import asyncio
import hashlib
import logging
from pathlib import Path
from typing import Any

try:
    import probatio as vol
except ImportError:  # pragma: no cover
    import voluptuous as vol  # type: ignore[no-redef]

from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er

from .const import CONF_SCHEMA, DOMAIN
from .fsm import DEFAULT_FSM_SCHEMA, FsmValidationError, parse_fsm_schema

_LOGGER = logging.getLogger(__name__)

URL_BASE = "/state_machine_static"
FRONTEND_DIR = Path(__file__).parent / "frontend"
PANEL_FILENAME = "state-machine-panel.js"
DATA_STATIC_REGISTERED = f"{DOMAIN}_static_registered"
DATA_WS_REGISTERED = f"{DOMAIN}_ws_registered"
DATA_PANEL_LOCK = f"{DOMAIN}_panel_lock"


def _compute_bundle_hash(path: Path) -> str:
    """Return a short content hash for cache busting, or 'dev' if missing."""
    if not path.is_file():
        return "dev"
    return hashlib.sha256(path.read_bytes()).hexdigest()[:12]


@websocket_api.websocket_command(
    {
        vol.Required("type"): "state_machine/list_entries",
    }
)
@websocket_api.require_admin
@callback
def ws_list_entries(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return configured State Machine entries and their schemas."""
    ent_reg = er.async_get(hass)
    entries_payload: list[dict[str, Any]] = []
    for entry in hass.config_entries.async_entries(DOMAIN):
        reg_entries = er.async_entries_for_config_entry(ent_reg, entry.entry_id)
        entity_id = reg_entries[0].entity_id if reg_entries else None
        entries_payload.append(
            {
                "entry_id": entry.entry_id,
                "title": entry.title,
                "entity_id": entity_id,
                "schema": entry.options.get(CONF_SCHEMA, DEFAULT_FSM_SCHEMA),
            }
        )
    connection.send_result(msg["id"], {"entries": entries_payload})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "state_machine/save_schema",
        vol.Required("entry_id"): str,
        vol.Required("schema"): dict,
    }
)
@websocket_api.require_admin
@callback
def ws_save_schema(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Validate and persist an updated FSM schema to a config entry."""
    entry_id: str = msg["entry_id"]
    entry = hass.config_entries.async_get_entry(entry_id)
    if entry is None or entry.domain != DOMAIN:
        connection.send_error(
            msg["id"],
            "not_found",
            f"State Machine config entry {entry_id!r} was not found",
        )
        return

    schema = msg["schema"]
    try:
        parse_fsm_schema(schema)
    except FsmValidationError as err:
        _LOGGER.debug("WebSocket schema validation failed: %s", err)
        connection.send_error(msg["id"], err.error_key, str(err))
        return

    hass.config_entries.async_update_entry(
        entry,
        options={**entry.options, CONF_SCHEMA: schema},
    )
    connection.send_result(msg["id"], {"entry_id": entry_id, "schema": schema})


async def async_register_panel(hass: HomeAssistant) -> None:
    """Register the State Machine WebSocket commands and custom config panel."""
    if not hass.data.get(DATA_WS_REGISTERED):
        websocket_api.async_register_command(hass, ws_list_entries)
        websocket_api.async_register_command(hass, ws_save_schema)
        hass.data[DATA_WS_REGISTERED] = True

    panel_lock: asyncio.Lock = hass.data.setdefault(DATA_PANEL_LOCK, asyncio.Lock())
    async with panel_lock:
        if (
            getattr(hass, "http", None) is not None
            and not hass.data.get(DATA_STATIC_REGISTERED)
            and FRONTEND_DIR.is_dir()
        ):
            await hass.http.async_register_static_paths(
                [StaticPathConfig(URL_BASE, str(FRONTEND_DIR), cache_headers=True)]
            )
            hass.data[DATA_STATIC_REGISTERED] = True

        if not frontend.async_panel_exists(hass, DOMAIN):
            version_hash = await hass.async_add_executor_job(
                _compute_bundle_hash, FRONTEND_DIR / PANEL_FILENAME
            )
            await panel_custom.async_register_panel(
                hass=hass,
                frontend_url_path=DOMAIN,
                webcomponent_name="state-machine-panel",
                sidebar_title="State Machines",
                sidebar_icon="mdi:state-machine",
                module_url=f"{URL_BASE}/{PANEL_FILENAME}?v={version_hash}",
                config_panel_domain=DOMAIN,
                embed_iframe=False,
                require_admin=True,
            )


@callback
def async_unregister_panel(hass: HomeAssistant) -> None:
    """Remove the custom config panel when no entries remain loaded."""
    if DOMAIN in hass.data.get(frontend.DATA_PANELS, {}):
        frontend.async_remove_panel(hass, DOMAIN, warn_if_unknown=False)
