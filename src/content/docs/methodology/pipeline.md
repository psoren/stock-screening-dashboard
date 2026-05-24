---
title: The 5-skill pipeline
description: How the infrastructure stacks — broad universe scan → ranked verdicts → per-ticker deep-dive, with two research skills underneath.
---

> Five composable Claude Code skills, stacked from broad to deep. Each can be invoked on its own; the screener layer composes the other four.

```
                       ┌─────────────────────────────────────────┐
                       │  stock-discovery                        │
                       │  Universe scan (Russell-1000-ish)       │
                       │  → top-40 candidates                    │
                       └────────────────┬────────────────────────┘
                                        │ (CSV of tickers)
                                        ▼
                       ┌─────────────────────────────────────────┐
                       │  stock-pick-screener                    │
                       │  Composes 5 signal layers:              │
                       │   • fundamentals + Reddit               │
                       │   • AI THREAT/OPP classifier            │
                       │   • multi-cat 10-K LLM                  │
                       │   • smart-money (insider + analyst)     │
                       │   • earnings 8-K tone                   │
                       │  → BUY / HOLD / AVOID + score breakdown │
                       └────────────┬───────────────┬────────────┘
                                    │               │
                  ┌─────────────────┘               └─────────────────┐
                  ▼                                                   ▼
   ┌──────────────────────────┐                  ┌──────────────────────────────┐
   │  stock-deep-analysis     │                  │  stock-10k-diff-backtest     │
   │  yfinance + 10-K + SEC   │                  │  Lazy Prices replication,    │
   │  + Reddit sentiment      │                  │  + AI semantic classifier,   │
   │  per-ticker (used by     │                  │  + walk-forward, +momentum   │
   │  screener + standalone)  │                  │  control. Research backbone. │
   └──────────────────────────┘                  └──────────────────────────────┘

                       ┌─────────────────────────────────────────┐
                       │  reddit-callers-analysis                │
                       │  Arctic Shift API → per-user backtest   │
                       │  Reverse "who called X" + leaderboard   │
                       │  + forward monitor for top callers      │
                       └─────────────────────────────────────────┘
```

## The five skills

### 1. stock-discovery
- **Input:** S&P 500 + S&P 400 ticker list (fetched from Wikipedia once, cached 30 days).
- **3-stage funnel:** (a) yfinance batch filter on mkt cap, fwd P/E, growth, margin; (b) smart-money signal scan on survivors (insider Form 4 + analyst recommendations + EPS revisions); (c) top-N candidates.
- **Output:** ranked CSV of candidates with score breakdowns.

### 2. stock-pick-screener
- **Input:** CSV of tickers.
- **Composes:** 5 signal sources, weighted by the [tightened v3 scoring rubric](../backtest/).
- **Output:** BUY / HOLD / WEAK / AVOID verdict per ticker + full data tables.

### 3. stock-deep-analysis
- **Input:** one or more tickers.
- **Pulls:** yfinance fundamentals + 10-year history + max drawdown; SEC EDGAR latest 10-K + risk-factor keyword tallies; Reddit sentiment from r/WSB + r/stocks + r/investing (parallel fetch, 24h cache).
- **Used as:** standalone per-ticker writeup OR upstream of the screener.

### 4. stock-10k-diff-backtest
- **Research skill.** Tests whether year-over-year 10-K language changes predict forward returns.
- Replicates [Cohen-Malloy-Nguyen 2020 "Lazy Prices"](https://www.journals.uchicago.edu/doi/abs/10.1086/710302) — finds the direction is *reversed* in mega-caps 2018-2022, then decayed.
- This is where the [10-K AI THREAT/OPPORTUNITY finding](../../findings/ai-tone-signal/) came from.

### 5. reddit-callers-analysis
- **Research skill.** Per-user backtest of WSB DD-flair posts.
- Uses [Arctic Shift](https://github.com/ArthurHeitmann/arctic_shift) (free community-maintained Reddit archive API — no Reddit API key needed).
- Forward monitor (`scripts/forward_monitor.py`) writes new posts from the watchlist to obsidian inbox via cron.

## Why "skills" not "scripts"

[Claude Code skills](https://docs.claude.com/en/docs/claude-code/skills) are markdown + scripts in `~/.claude/skills/<name>/`. They register with Claude Code so trigger phrases ("/stock-pick-screener", "screen these stocks", etc.) invoke them with the right context. Lets the same code be both a CLI tool *and* a Claude-assistant capability without duplication.

## Composition example

The "discover new candidates → screen them" workflow chains discovery → screener:

```bash
# 1. Discovery surfaces 40 candidates from 903 tickers
uv run [...] ~/.claude/skills/stock-discovery/scripts/discover.py \
  --preset multi-signal --top 40 --out candidates.csv

# 2. Screener runs full v3 verdicts on those 40
uv run [...] ~/.claude/skills/stock-pick-screener/scripts/screener.py \
  --tickers candidates.csv --out full_analysis.md
```

That's how the [7 discovery BUYs](../../findings/discovery-picks/) (HBAN, GEN, EQT, EXE, BRO, SPG, CEG) were generated.
