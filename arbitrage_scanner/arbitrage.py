"""Core arbitrage math: given the best available odds per outcome across a set
of bookmakers, determine whether a guaranteed-profit (arbitrage) bet exists
and how to split a total stake across the outcomes.
"""
from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class OddsQuote:
    bookmaker_key: str
    bookmaker_title: str
    price: float


@dataclass(frozen=True)
class ArbLeg:
    outcome: str
    quote: OddsQuote
    stake: float
    payout: float


@dataclass(frozen=True)
class ArbitrageOpportunity:
    legs: list[ArbLeg]
    total_stake: float
    guaranteed_return: float
    net_profit: float
    net_profit_pct: float


def find_arbitrage(
    outcomes: dict[str, list[OddsQuote]], total_stake: float
) -> ArbitrageOpportunity | None:
    """outcomes maps an outcome name (e.g. team name or 'Draw') to every quote
    seen for it across bookmakers. Picks the best (highest) price per outcome
    and checks whether the sum of implied probabilities is under 1.0.
    """
    if not outcomes or any(not quotes for quotes in outcomes.values()):
        return None

    best: dict[str, OddsQuote] = {
        name: max(quotes, key=lambda q: q.price) for name, quotes in outcomes.items()
    }

    if any(q.price <= 1.0 for q in best.values()):
        return None

    implied = {name: 1.0 / q.price for name, q in best.items()}
    total_implied = sum(implied.values())
    if total_implied >= 1.0:
        return None

    guaranteed_return = total_stake / total_implied
    net_profit = guaranteed_return - total_stake
    net_profit_pct = (1.0 / total_implied - 1.0) * 100.0

    legs = [
        ArbLeg(
            outcome=name,
            quote=quote,
            stake=total_stake * implied[name] / total_implied,
            payout=(total_stake * implied[name] / total_implied) * quote.price,
        )
        for name, quote in best.items()
    ]

    return ArbitrageOpportunity(
        legs=legs,
        total_stake=total_stake,
        guaranteed_return=guaranteed_return,
        net_profit=net_profit,
        net_profit_pct=net_profit_pct,
    )
