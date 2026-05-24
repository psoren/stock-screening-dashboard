---
title: Discovery picks
description: Russell-1000-ish universe scan — surfaced 7 candidate stocks not currently in the watched portfolio.
---

> Run date: **2026-05-23**. Universe: S&P 500 + S&P 400 mid-caps (903 tickers, fetched from Wikipedia, cached locally). The discovery skill funnels through fundamentals → smart-money signal → top-N, then the screener runs the full v3 composite on the survivors.

## Funnel stats

<div class="stat-grid">
<div class="stat-card">
  <span class="stat-value">903</span>
  <span class="stat-label">universe size</span>
  <span class="stat-sub">S&P 500 + S&P 400</span>
</div>
<div class="stat-card">
  <span class="stat-value">532</span>
  <span class="stat-label">passed stage-1 fundamentals</span>
  <span class="stat-sub">mkt cap >$1B, fwd P/E in [0,60], rev growth >5%, op margin >0</span>
</div>
<div class="stat-card">
  <span class="stat-value">150</span>
  <span class="stat-label">stage-2 smart-money scan</span>
  <span class="stat-sub">capped to top-150 by revenue growth</span>
</div>
<div class="stat-card">
  <span class="stat-value">40</span>
  <span class="stat-label">top candidates</span>
</div>
<div class="stat-card">
  <span class="stat-value">7</span>
  <span class="stat-label">BUY after full screener</span>
</div>
</div>

## The 7 BUYs from full screener

| Rank | Ticker | Score | Sector | Standout signal |
|---:|---|---:|---|---|
| 1 | **HBAN** | +8 | Regional bank | Fwd P/E **8**, strong-buy +25% analyst upside, AI=NEUTRAL (no LLM noise). Cleanest pure-value-and-momentum pick. |
| 2 | **GEN** | +7 | Cybersecurity (NortonLifeLock+Avast) | Op margin **63%**, fwd P/E 8, **earnings 8-K tone classified OPPORTUNITY** ("record revenue $5B+, beat guidance, strong demand for Cyber Safety Platform"). Cross-signal divergence with 10-K=BOTH worked as designed. |
| 3 | **EQT** | +6 | Natural gas | Revenue +50%, op margin **57%**, fwd P/E 12. ⚠ -88% max drawdown — energy is volatile. |
| 4 | **EXE** | +5 | Natural gas | Insider open-market buying, +34% analyst upside, fwd P/E 10. |
| 5 | **BRO** | +5 | Insurance broker | Op margin 47%, fwd P/E 12, +2 buy-rec analyst revisions in last month. ⚠ 1y return -47% — needs explanation (deep value or red flag?). |
| 6 | **SPG** | +5 | Mall REIT | **CLUSTER BUY: 10 different insiders bought open-market, 0 sold in last 90 days.** Strongest single signal anywhere in the run. Op margin 43%, near 52w high. |
| 7 | **CEG** | +5 | Nuclear power | Revenue **+64% YoY**, 5y CAGR **+58%**. AI-data-center power demand thesis. ⚠ already up 58%/yr for 5 years — most of story may be priced. |

## Most actionable single signals

- **SPG 10-insider cluster buy** — rare conviction. That's 10 *different* insiders making open-market buying decisions with their own money in 90 days. Worth understanding what they see in mall REIT.
- **GEN cross-signal confirmation** — 10-K alone labels AI=BOTH (slight negative per our backtest), but the most recent earnings 8-K explicitly says "record revenue, beat guidance, strong demand." This is the exact divergence the multi-source rubric is designed to surface.
- **HBAN cleanest pure-value pick** — no AI noise, no earnings drama, just rev +34%, op margin 41%, fwd P/E 8, strong-buy consensus. The boring quality candidate.

## What to investigate before acting

- **BRO 1y return -47%.** Insurance brokers don't usually drop that hard. Either a deep-value mean-reversion setup or there's something fundamentally broken. The screener score doesn't tell you which. Read the 10-Q + recent earnings transcript.
- **EQT max DD -88%.** Even with strong current fundamentals, the next gas-price dip can halve the position. Size accordingly.
- **CEG up 58% CAGR over 5 years.** The "AI data center power demand" thesis is widely known and priced. Analyst upside is only +24%.

## Reproducibility

```bash
uv run --with pandas --with lxml --with requests --with yfinance --with numpy \
  ~/.claude/skills/stock-discovery/scripts/discover.py \
  --preset multi-signal --top 40 --out reports/candidates.csv

# then full screener on the shortlist:
uv run [...] ~/.claude/skills/stock-pick-screener/scripts/screener.py \
  --tickers reports/candidates.csv --out reports/full_analysis.md
```

The full discovery report (top 40 candidates with breakdowns) is at `~/.claude/skills/stock-discovery/reports/discovery.md`.
