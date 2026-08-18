"""Hourly entry point: scan configured sports/bookmakers for arbitrage
opportunities and push a Telegram alert for each new/changed one.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import logging
import sys
from datetime import datetime, timezone
from pathlib import Path

from .arbitrage import ArbitrageOpportunity, OddsQuote, find_arbitrage
from .config import Config, load_config
from .notifier import TelegramNotifier
from .odds_api import OddsAPIClient, OddsAPIError

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger("arbitrage_scanner")

STATE_PATH = Path("state.json")
PROFIT_CHANGE_THRESHOLD = 0.5  # percentage points


def load_state() -> dict:
    if STATE_PATH.exists():
        return json.loads(STATE_PATH.read_text())
    return {}


def save_state(state: dict) -> None:
    STATE_PATH.write_text(json.dumps(state, indent=2, sort_keys=True))


def opportunity_key(sport_key: str, event_id: str, market: str) -> str:
    raw = f"{sport_key}:{event_id}:{market}"
    return hashlib.sha1(raw.encode()).hexdigest()[:16]


def should_alert(state: dict, key: str, profit_pct: float, realert_hours: float) -> bool:
    prev = state.get(key)
    if prev is None:
        return True
    prev_time = datetime.fromisoformat(prev["last_alert"])
    age_hours = (datetime.now(timezone.utc) - prev_time).total_seconds() / 3600
    profit_moved = abs(profit_pct - prev["profit_pct"]) >= PROFIT_CHANGE_THRESHOLD
    return age_hours >= realert_hours or profit_moved


def format_alert(
    sport_title: str,
    event_label: str,
    commence_time: str,
    market: str,
    opp: ArbitrageOpportunity,
) -> str:
    lines = [
        f"\U0001F3AF <b>Arbitrage Opportunity — {opp.net_profit_pct:.2f}% profit</b>",
        f"{sport_title} — {event_label} ({market})",
        f"Kickoff: {commence_time}",
        "",
    ]
    for leg in opp.legs:
        lines.append(
            f"• {leg.outcome} @ {leg.quote.price:.2f} — "
            f"bet {leg.stake:.2f} ({leg.quote.bookmaker_title})"
        )
    lines.append("")
    lines.append(
        f"Total stake: {opp.total_stake:.2f} | Guaranteed return: {opp.guaranteed_return:.2f} "
        f"| Net profit: {opp.net_profit:.2f} ({opp.net_profit_pct:.2f}%)"
    )
    return "\n".join(lines)


def _sport_odds_kwargs(cfg: Config) -> dict:
    if cfg.bookmakers:
        return {"bookmakers": ",".join(sorted(cfg.bookmakers))}
    return {"regions": cfg.regions}


def list_bookmakers(client: OddsAPIClient, cfg: Config) -> None:
    """Print every bookmaker key/title seen for the configured sport groups
    and regions, so you can pick the exact keys for the books you hold
    accounts with and put them in config.yaml's `bookmakers:` list.
    """
    sports = [s for s in client.get_sports() if s.get("group") in cfg.sport_groups and s.get("active")]
    seen: dict[str, str] = {}
    for sport in sports:
        try:
            events = client.get_odds(sport["key"], regions=cfg.regions)
        except OddsAPIError as exc:
            log.warning("Skipping %s: %s", sport["key"], exc)
            continue
        for event in events:
            for bm in event.get("bookmakers", []):
                seen[bm["key"]] = bm["title"]

    if not seen:
        print("No bookmakers found for the configured sport_groups/regions.")
        return
    for key, title in sorted(seen.items()):
        print(f"{key:25s} {title}")


def run_scan(cfg: Config) -> None:
    client = OddsAPIClient(cfg.odds_api_key)
    notifier = TelegramNotifier(cfg.telegram_bot_token, cfg.telegram_chat_id)
    state = load_state()
    seen_keys: set[str] = set()

    try:
        all_sports = client.get_sports()
    except OddsAPIError as exc:
        log.error("Failed to fetch sports list: %s", exc)
        sys.exit(1)

    sports = [s for s in all_sports if s.get("group") in cfg.sport_groups and s.get("active")]
    log.info("Scanning %d sports: %s", len(sports), ", ".join(s["key"] for s in sports))

    odds_kwargs = _sport_odds_kwargs(cfg)
    alerts_sent = 0

    for sport in sports:
        try:
            events = client.get_odds(sport["key"], **odds_kwargs)
        except OddsAPIError as exc:
            log.warning("Skipping %s: %s", sport["key"], exc)
            continue

        for event in events:
            event_label = f"{event.get('home_team', '?')} vs {event.get('away_team', '?')}"
            markets: dict[str, dict[str, list[OddsQuote]]] = {}

            for bm in event.get("bookmakers", []):
                if cfg.bookmakers and bm["key"] not in cfg.bookmakers:
                    continue
                for market in bm.get("markets", []):
                    outcomes = markets.setdefault(market["key"], {})
                    for outcome in market.get("outcomes", []):
                        outcomes.setdefault(outcome["name"], []).append(
                            OddsQuote(bm["key"], bm["title"], outcome["price"])
                        )

            for mkey, outcomes in markets.items():
                opp = find_arbitrage(outcomes, cfg.stake)
                if opp is None or opp.net_profit_pct < cfg.min_profit_pct:
                    continue

                key = opportunity_key(sport["key"], event["id"], mkey)
                seen_keys.add(key)
                if not should_alert(state, key, opp.net_profit_pct, cfg.realert_hours):
                    continue

                text = format_alert(
                    sport.get("title", sport["key"]),
                    event_label,
                    event.get("commence_time", ""),
                    mkey,
                    opp,
                )
                try:
                    notifier.send(text)
                except Exception as exc:  # noqa: BLE001 - keep scanning on notify failure
                    log.error("Failed to send alert for %s: %s", event_label, exc)
                    continue

                alerts_sent += 1
                log.info("Alerted: %s (%.2f%%)", event_label, opp.net_profit_pct)
                state[key] = {
                    "last_alert": datetime.now(timezone.utc).isoformat(),
                    "profit_pct": opp.net_profit_pct,
                }

    for key in list(state.keys()):
        if key not in seen_keys:
            del state[key]

    save_state(state)
    log.info("Scan complete. %d alert(s) sent.", alerts_sent)


def main() -> None:
    parser = argparse.ArgumentParser(description="Scan sportsbook odds for arbitrage opportunities.")
    parser.add_argument("--config", default="config.yaml")
    parser.add_argument(
        "--list-bookmakers",
        action="store_true",
        help="Print available bookmaker keys/titles for the configured sport_groups/regions and exit.",
    )
    args = parser.parse_args()

    cfg = load_config(args.config)

    if args.list_bookmakers:
        list_bookmakers(OddsAPIClient(cfg.odds_api_key), cfg)
        return

    run_scan(cfg)


if __name__ == "__main__":
    main()
