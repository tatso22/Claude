from arbitrage_scanner.arbitrage import OddsQuote, find_arbitrage


def q(book: str, price: float) -> OddsQuote:
    return OddsQuote(book, book, price)


def test_finds_two_way_arbitrage():
    outcomes = {
        "Team A": [q("bookA", 2.10), q("bookB", 1.95)],
        "Team B": [q("bookA", 1.70), q("bookB", 2.05)],
    }
    opp = find_arbitrage(outcomes, total_stake=100)

    assert opp is not None
    assert opp.net_profit_pct > 0

    picked = {leg.outcome: leg.quote.bookmaker_key for leg in opp.legs}
    assert picked["Team A"] == "bookA"
    assert picked["Team B"] == "bookB"

    assert abs(sum(leg.stake for leg in opp.legs) - 100) < 1e-6
    payouts = [leg.payout for leg in opp.legs]
    assert max(payouts) - min(payouts) < 1e-6  # payout is equal regardless of outcome


def test_no_arbitrage_returns_none():
    outcomes = {
        "Home": [q("bookA", 2.00)],
        "Draw": [q("bookA", 3.20)],
        "Away": [q("bookA", 3.80)],
    }
    assert find_arbitrage(outcomes, total_stake=100) is None


def test_three_way_arbitrage_across_books():
    outcomes = {
        "Home": [q("bookA", 2.60), q("bookB", 2.40)],
        "Draw": [q("bookA", 3.30), q("bookB", 3.40)],
        "Away": [q("bookA", 3.90), q("bookB", 4.20)],
    }
    opp = find_arbitrage(outcomes, total_stake=100)

    assert opp is not None
    assert opp.net_profit_pct == 9.07 or round(opp.net_profit_pct, 2) == 9.07


def test_missing_outcome_quotes_returns_none():
    outcomes = {
        "Home": [q("bookA", 2.10)],
        "Away": [],
    }
    assert find_arbitrage(outcomes, total_stake=100) is None
