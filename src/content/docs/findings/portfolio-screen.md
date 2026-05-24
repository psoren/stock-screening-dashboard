---
title: Portfolio screener — current run
description: BUY / HOLD / AVOID verdicts on a specific 30-stock list, using the full 5-signal pipeline.
---

> Run date: **2026-05-23**. Verdicts use the v3 composite score: fundamentals + Reddit sentiment + 10-K AI semantic classifier + multi-category 10-K signals (litigation / customer concentration / going concern / accounting changes / supply chain) + smart money (insider Form 4 + analyst recommendations) + earnings 8-K tone.

## Distribution

<div class="stat-grid">
<div class="stat-card">
  <span class="stat-value">3</span>
  <span class="stat-label">BUY</span>
</div>
<div class="stat-card">
  <span class="stat-value">8</span>
  <span class="stat-label">HOLD</span>
</div>
<div class="stat-card">
  <span class="stat-value">17</span>
  <span class="stat-label">WEAK / TRIM</span>
</div>
<div class="stat-card">
  <span class="stat-value">2</span>
  <span class="stat-label">AVOID</span>
</div>
</div>

## BUY (3)

| Ticker | Score | Why |
|---|---:|---|
| **PLTR** | +7 | Revenue +85%, op margin 46%, AI=OPPORTUNITY (+2), Reddit +0.46 sent, strong-buy analyst. ⚠ Fwd P/E 66 — already-priced. |
| **NVDA** | +7 | Revenue +85%, op margin 66%, AI=OPPORTUNITY, GARP fwd P/E 17. **Cross-signal divergence: earnings 8-K tone classified THREAT (-2)** because of China revenue exclusion + tax headwinds. CEO/CFO have 7 open-market sales in last 90d. |
| **AMD** | +5 | Revenue +38%, GARP P/E 36 vs growth 38%, +30% alpha vs SPY 5y. CEO/CFO insider selling -2 partly offsets. |

## AVOID (2)

| Ticker | Score | Why |
|---|---:|---|
| **TSLA** | -5 | AI=BOTH (-2), fwd P/E **170** with 16% growth (-2 valuation penalty), max DD -74%, CEO/CFO insider selling. Multiple independent negatives stack. |
| **AMZN** | -4 | AI=BOTH (-2), multi-category 10-K flags (litigation), insider selling, valuation borderline. |

## Notable cross-signal divergences

The most informative output of the v3 run isn't the verdicts themselves — it's where independent signals *disagree*:

- **NVDA**: 10-K AI=OPPORTUNITY (+2) but earnings 8-K tone = THREAT (-2). Management's annual disclosure is bullish; their latest quarterly update tone is defensive (China revenue exclusion, tax headwinds, "modest" guidance). This was the first time we've seen the two diverge in our data. Watch for follow-through.
- **CEO/CFO insider selling at NVDA, AMD, TSLA**: All three of the AI-darling concentrated names show executive de-risking via Form 4. The dollar magnitude isn't disclosed, but the *count* (NVDA 7 sales, AMD 10, TSLA 5) is high.

## Caveats

- Score is a heuristic, not a model. Thresholds were tuned to *make a usable distribution*, not to optimize backtest alpha.
- The WEAK/TRIM cluster (17 names) is the rubric being too punitive — most are score 0, which probably belongs in HOLD. The signal range expanded in v3 (from -3..+9 in v2 to -12..+12 in v3), but the verdict thresholds didn't widen to match.
- 10-K AI signal is the same one [described here](../ai-tone-signal/), with the same caveats — look-ahead leakage in particular hasn't been ruled out.
- Insider Form 4 signals are noisy for mega-caps where executives sell stock for lifestyle/diversification; "NVDA 7 sells" is harder to interpret than "small-cap, CEO bought $5M on the open market last week."

## Reproducibility

Code: `~/.claude/skills/stock-pick-screener/scripts/screener.py`. Verbatim CSV at `reports/picks_v3.md`.

```bash
uv run --with yfinance --with requests --with vaderSentiment --with pandas \
  --with numpy --with beautifulsoup4 --with scikit-learn \
  scripts/screener.py --tickers your_holdings.csv --out report.md
```
