# Sports Arbitrage Scanner

Scans soccer, basketball, and tennis moneyline (h2h) markets every hour across
a configurable list of bookmakers, finds arbitrage opportunities (where
betting all outcomes of the same event across different books guarantees a
profit regardless of the result), and pushes a Telegram alert with the
market, each outcome, the stake to place on it, the bookmaker, and the net
profit %.

## How it works

1. A GitHub Actions workflow (`.github/workflows/scan.yml`) runs
   `python -m arbitrage_scanner.scanner` every hour.
2. The scanner fetches live odds from [The Odds API](https://the-odds-api.com)
   for the sport groups in `config.yaml`, restricted to the bookmakers you
   list there.
3. For every event/market, it takes the best available price per outcome
   across your bookmakers and checks whether the sum of implied probabilities
   is under 100% (`arbitrage_scanner/arbitrage.py`). If so, it computes how to
   split your configured stake across the outcomes for a guaranteed profit.
4. Opportunities at or above `min_profit_pct` trigger a Telegram message. A
   `state.json` file (committed back to the repo by the workflow) avoids
   re-alerting the same still-open opportunity every hour.

This project **does not** read your phone or place bets automatically - it
can't access apps on your device, and bookmakers' terms of service generally
prohibit automated betting. It only tells you where to place manual bets.

## Why not scan your phone's apps directly

There's no supported way for a script to read odds out of native betting
apps. This scanner instead uses The Odds API, a licensed odds-aggregation
service, and filters results down to only the bookmakers you actually use so
every alert is something you can act on.

## Setup

### 1. Get an Odds API key

Sign up at <https://the-odds-api.com> and grab your API key. Check your
plan's request quota - scanning many sports hourly can use it up quickly on
the free tier; trim `sport_groups` or `bookmakers` in `config.yaml` if you
hit limits.

### 2. Create a Telegram bot

1. Message [@BotFather](https://t.me/BotFather) on Telegram, run `/newbot`,
   and copy the bot token it gives you.
2. Message your new bot once (anything), then visit
   `https://api.telegram.org/bot<TOKEN>/getUpdates` in a browser and copy the
   `chat.id` value - that's your `TELEGRAM_CHAT_ID`.

### 3. Add GitHub Actions secrets

In this repo: **Settings → Secrets and variables → Actions → New repository
secret**, add:

- `ODDS_API_KEY`
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

### 4. Confirm your bookmaker keys

The `bookmakers:` list in `config.yaml` is a best-guess placeholder. Verify
it against what the API actually returns for your region:

```bash
pip install -r requirements.txt
export ODDS_API_KEY=your_key_here
export TELEGRAM_BOT_TOKEN=unused_for_this_command
export TELEGRAM_CHAT_ID=unused_for_this_command
python -m arbitrage_scanner.scanner --list-bookmakers
```

This prints every bookmaker key/title available for the configured
`sport_groups`/`regions`. Cross-reference it against the Greek-licensed books
you hold accounts with, then edit `bookmakers:` in `config.yaml` to match
exactly.

#### If your bookmaker isn't covered

The Odds API doesn't cover every regional brand (some Greek-market books like
Stoiximan, Novibet, or OPAP may not appear). If a book you use is missing:

- Check if it's listed under a different key/parent brand (e.g. Stoiximan is
  part of Kaizen Gaming, which also runs Betano in other markets).
- Drop it from `bookmakers:` and rely on whichever of your books the API does
  cover.
- Or extend `arbitrage_scanner/odds_api.py` with a scraper for that specific
  book (fragile, and check its Terms of Service first - most prohibit
  automated access).

### 5. Tune stake and thresholds

Edit `stake`, `min_profit_pct`, and `realert_hours` in `config.yaml` to taste.

### 6. Enable the schedule

GitHub Actions only runs `schedule` triggers from the repository's **default
branch**. Until this branch is merged, trigger a run manually from the
Actions tab (`workflow_dispatch`) to test it end-to-end.

## Running locally

```bash
pip install -r requirements.txt
export ODDS_API_KEY=...
export TELEGRAM_BOT_TOKEN=...
export TELEGRAM_CHAT_ID=...
python -m arbitrage_scanner.scanner
```

## Tests

```bash
pip install -r requirements.txt
pytest
```

## Important caveats

- **Odds move.** There's a delay between the hourly scan and you placing all
  legs of a bet manually - always double check live odds in each app before
  staking, since a real edge can vanish in minutes.
- **Bookmakers limit arbitrage bettors.** Frequent, one-sided bets sized to
  exploit mispricing are a well-known pattern books watch for and often
  restrict ("gubbing") - use your own judgement on stake sizes and frequency.
- **This tool is informational only.** It doesn't place bets, verify your
  bookmaker balances, or account for bet limits per outcome.
