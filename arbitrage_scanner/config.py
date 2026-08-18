from __future__ import annotations

import dataclasses
import os

import yaml


@dataclasses.dataclass
class Config:
    odds_api_key: str
    telegram_bot_token: str
    telegram_chat_id: str
    sport_groups: list[str]
    regions: str
    bookmakers: set[str]
    stake: float
    min_profit_pct: float
    realert_hours: float


def _require_env(name: str) -> str:
    value = os.environ.get(name)
    if not value:
        raise RuntimeError(f"Missing required environment variable: {name}")
    return value


def load_config(path: str = "config.yaml") -> Config:
    with open(path, "r", encoding="utf-8") as f:
        raw = yaml.safe_load(f) or {}

    return Config(
        odds_api_key=_require_env("ODDS_API_KEY"),
        telegram_bot_token=_require_env("TELEGRAM_BOT_TOKEN"),
        telegram_chat_id=_require_env("TELEGRAM_CHAT_ID"),
        sport_groups=raw.get("sport_groups", ["Soccer", "Basketball", "Tennis"]),
        regions=raw.get("regions", "eu"),
        bookmakers=set(raw.get("bookmakers", [])),
        stake=float(raw.get("stake", 100)),
        min_profit_pct=float(raw.get("min_profit_pct", 0.5)),
        realert_hours=float(raw.get("realert_hours", 6)),
    )
