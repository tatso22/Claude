"""Thin client for The Odds API (https://the-odds-api.com)."""
from __future__ import annotations

import requests

BASE_URL = "https://api.the-odds-api.com/v4"


class OddsAPIError(RuntimeError):
    pass


class OddsAPIClient:
    def __init__(self, api_key: str, session: requests.Session | None = None):
        self.api_key = api_key
        self.session = session or requests.Session()

    def get_sports(self) -> list[dict]:
        resp = self.session.get(f"{BASE_URL}/sports", params={"apiKey": self.api_key}, timeout=20)
        self._check(resp)
        return resp.json()

    def get_odds(
        self,
        sport_key: str,
        markets: str = "h2h",
        regions: str | None = None,
        bookmakers: str | None = None,
    ) -> list[dict]:
        """Fetch odds for a sport. Pass either `regions` (e.g. "eu") or a
        comma-separated `bookmakers` string of exact bookmaker keys -
        the API accepts only one of the two.
        """
        if not regions and not bookmakers:
            raise ValueError("Must specify either regions or bookmakers")

        params = {"apiKey": self.api_key, "markets": markets, "oddsFormat": "decimal"}
        if bookmakers:
            params["bookmakers"] = bookmakers
        else:
            params["regions"] = regions

        resp = self.session.get(f"{BASE_URL}/sports/{sport_key}/odds", params=params, timeout=20)
        self._check(resp)
        return resp.json()

    @staticmethod
    def _check(resp: requests.Response) -> None:
        if resp.status_code != 200:
            raise OddsAPIError(f"Odds API error {resp.status_code}: {resp.text[:300]}")
