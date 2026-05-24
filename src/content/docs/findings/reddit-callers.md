---
title: "Finding 2: Reddit DD callers are mostly noise"
description: 2-year backtest of 15,175 r/wallstreetbets DD posts. No stable alpha-generators survive close inspection.
---

> **Headline:** Backtested 15,175 r/wallstreetbets DD-flair posts from 2023-01-01 → 2024-12-01. Only **22 of 9,722 authors** had ≥15 DD posts in the window. Of the top 14 evaluated, **only 1 had t ≥ +2** (u/Xtianus21 at +2.06). Qualitative inspection killed even that — it was one thematic bet (ACHR Archer Aviation) that's since reversed -40%. **No stable alpha-generators identified.**

## What was tested

Two flows, sharing an Arctic Shift API + yfinance backbone (free, no Reddit API key required):

1. **Reverse "who called X" analysis** — for 10 stocks that 5x+'d in 2023-2024 (NVDA, PLTR, SMCI, MSTR, AVGO, IONQ, RGTI, SOUN, COIN, META), find all WSB DD posts mentioning that ticker in the 9 months *before* the run. Identify recurring authors.

2. **Leaderboard** — pull every DD-flair WSB post in 2023-2024, group by author, evaluate each user's full post history for 180-day forward alpha vs SPY. Surface the highest |t-stat| authors.

## What the leaderboard found

<div class="stat-grid">
<div class="stat-card">
  <span class="stat-value">15,175</span>
  <span class="stat-label">DD posts in window</span>
  <span class="stat-sub">2023-01-01 → 2024-12-01</span>
</div>
<div class="stat-card">
  <span class="stat-value">9,722</span>
  <span class="stat-label">unique authors</span>
  <span class="stat-sub">most post 1-2 DDs ever</span>
</div>
<div class="stat-card">
  <span class="stat-value">22</span>
  <span class="stat-label">authors with ≥15 posts</span>
  <span class="stat-sub">the "prolific DD" population is tiny</span>
</div>
<div class="stat-card">
  <span class="stat-value">1 / 14</span>
  <span class="stat-label">with t ≥ +2 in deep-dive</span>
  <span class="stat-sub">u/Xtianus21 (and even that fell apart on inspection)</span>
</div>
</div>

### Top positive-alpha candidates (v2 — after fixing OTC + index-ticker bugs)

| Author | n | Mean α | Hit | t-stat | What killed it |
|---|---:|---:|---:|---:|---|
| u/Xtianus21 | 15 | +17.87% | 60% | +2.06 | One thematic bet (ACHR +199%) — ACHR has since fallen -40% YoY. They kept doubling down on losing position. Not stable skill. |
| u/Stonkgang_ | 23 | +16.81% | 65% | +1.54 | Suggestive but borderline. RDW (Redwire Space) +246% as best call — also a single concentrated bet. |
| u/CalmGains | 23 | +8.30% | 65% | +1.52 | Borderline. PLTR +91% as best. |

### Top negative-alpha candidates (potential contrarian fades)

| Author | n | Mean α | Hit | t-stat | What killed it |
|---|---:|---:|---:|---:|---|
| u/DaddyDersch | 92 | -24.56% | 0% | -25.73 | **Methodology artifact** — they're a macro/CPI commentator; "primary ticker" extraction grabs "CPI" (Consumer Price Index discussion) which has no real ticker. Excluded. |
| u/kc248eldridge (v1 only) | 24 | -37.84% | 17% | -2.95 | Exclusively pumps OTC penny stocks (RTON, VPRB, SAPX). Real contrarian signal but useless — only applies to micro-caps no real portfolio touches. Filtered out by OTC suspect flag in v2. |
| u/benbutch76 (v1 only) | 14 | +77.65% | 100% | +19.38 | 100% hit rate across 14 posts is implausibly clean. Penny-stock pumping with survivor bias — only posts that worked survived. Filtered out by OTC flag in v2. |
| u/robbinhood69 | 12 | -13.24% | 42% | -2.10 | Real contrarian signal but small n. |

### Distribution of t-stats (v2)

| Range | Count |
|---|---:|
| t < -3.0 | 2 (both methodology artifacts) |
| -3.0 ≤ t < -2.0 | 1 |
| -2.0 ≤ t < 0 | 4 |
| 0 ≤ t < +1.5 | 2 |
| +1.5 ≤ t < +2.0 | 2 |
| +2.0 ≤ t < +3.0 | 1 |
| t ≥ +3.0 | 0 |

## The methodology bugs we fixed in v2

1. **Index-ticker pollution.** Posts that only mention SPY/QQQ/VIX/CPI as their "primary ticker" are macro commentary, not stock picks. The v1 leaderboard surfaced u/DaddyDersch as -25 t-stat because their picks were "primary ticker = CPI" with alpha measured against SPY → near-zero return, repeatedly. v2 skips posts with only index tickers.
2. **OTC penny-stock churn.** Authors who exclusively post about OTC 5-letter tickers (HLFFF, RTON, VPRB) inflate their numbers either way — penny stocks have extreme volatility, and survivor bias is severe (failed pumps get deleted). v2 flags any ticker ≥5 chars or with price <$5 as OTC suspect and excludes from alpha computation.

After v2: 2 of the 3 top "signals" from v1 disappeared. The remaining ones don't hold up under qualitative inspection.

## Why this matters

The cross-mooner intersection (authors appearing in ≥3 mooner pre-windows) was misleading: the most-appearing authors (Badboyardie 4, live_rabbits 4) showed up because **they post a LOT**, not because they have skill. Their per-post normalized alpha is negative-to-noise.

The lesson: **"appears in pre-mooner windows" ≠ "has skill"**. Volume confounds with selection. The leaderboard's normalized t-stat is the right metric, and it surfaces a much thinner set of candidates.

## Forward monitor

A daily-cron script (`forward_monitor.py`) watches the surviving candidates (u/Xtianus21, u/Stonkgang_, u/CalmGains, u/robbinhood69, u/1ncehost) for new posts and writes them to the obsidian inbox. Even with all the above caveats, fresh DDs from previously-positive-alpha callers are at least worth *reading* — they don't have to be tradeable to be informative.

## Honest meta-conclusion

The WSB DD population has no clean alpha-generators in this 2-year window. This is consistent with the academic consensus (Bradley et al. 2022, Eaton et al. 2022) that retail-forum signals are mostly noise. The methodology found:

- 0 callers with stable, generalizable positive alpha
- 1 caller with real historical negative alpha (Badboyardie, -10pp/6mo at t=-2.08) — but they stopped posting in April 2023, so the signal is untradeable forward
- A bunch of one-shot thematic bets (Xtianus21's ACHR, Stonkgang_'s RDW) that backtest well in concentrated wins but don't generalize

**This is a useful negative result.** A lot of LLM-finance literature implies retail forums have signal; the population-level evidence here says: if there's signal, it's so thin and so noisy that finding it from public data is harder than it looks.
