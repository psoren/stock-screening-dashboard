---
title: How signals were tested
description: Methodology for the 10-K AI tone signal and the WSB DD leaderboard. Walk-forward, momentum control, multi-testing notes.
---

> Two distinct research workflows, each producing one of the findings in this dashboard. Both use yfinance for forward returns and Claude Haiku 4.5 for any LLM classification (via the `claude -p` CLI — no separate API key needed).

## 10-K AI tone signal — research workflow

### Universe
204 US-listed companies — S&P 500 large-caps (~100) + S&P 400 mid-caps (~50) + ~50 smaller growth names. Same fixed list across all tests; **survivorship bias is acknowledged**.

### Data extraction
For each ticker, the most recent 10-K is pulled via SEC EDGAR submissions API. Plain text via BeautifulSoup. Sections split by `Item 1A.` / `Item 7.` regex bookmarks. Cached at `data/cache/` so re-runs are fast.

### Signal candidates tested
1. **Cosine similarity** (TF-IDF, 1-2 grams) full text + per-section
2. **Length delta** (% growth in plain text characters YoY)
3. **Category-keyword deltas** for 14 categories (litigation, supply chain, AI competition, etc.) — keyword density change YoY
4. **LLM semantic classifier** — Claude reads AI-mention sentences and classifies as THREAT / OPPORTUNITY / BOTH / NEUTRAL

### Tests applied
- **Pooled t-stat** — basic ranking
- **Walk-forward** — train on filings ≤2022, test on >2022. If pooled looks good but train/test direction reverses, the signal is a sample-period artifact.
- **Momentum control** — regress forward alpha on prior 90-day alpha, use residuals. If signal lives in reverse-momentum rather than disclosure, residualizing kills it.
- **Sector breakdown** — does the signal replicate across independent sub-samples (consumer / health / industrial / tech)?

### What survived
- **AI THREAT/OPPORTUNITY semantic classifier:** -24.66pp 365d spread, t=-2.48, survives momentum control, replicates in 4 sectors. The headline.
- **Bag-of-words AI keyword spike:** did NOT survive walk-forward. Pooled t=-3.31 was misleading.
- **Full-text cosine similarity:** strong in 2018-2022 (Lazy Prices direction *reversed*), did NOT generalize past 2022.
- **Supply-chain keyword spike:** partial generalization, t=+1.36 in test period. Suggestive but not significant.

### Multiple-testing note
Across ~50 tests run (4 sections × 3 horizons + 14 categories × 3 horizons), Bonferroni-corrected threshold is t > 3.3. The AI THREAT signal at t=-2.77 (full sample) clears the unconfirmed but not the strict threshold.

## Reddit DD leaderboard — research workflow

### Data source
[Arctic Shift](https://github.com/ArthurHeitmann/arctic_shift) — community-maintained Reddit archive with a free public API. No Reddit API key required. Documented at `https://arctic-shift.photon-reddit.com/api/`.

Endpoints used:
- `/api/posts/search` with `subreddit`, `link_flair_text`, `after`, `before`, `title`, `selftext`, `author` filters
- Date-windowed pagination (cursor isn't exposed — advance `after` by last post's `created_utc + 1`)
- `limit=100` max with `link_flair_text` filter; `limit=auto` (up to 1000) without

### Window
2023-01-01 → 2024-12-01. Leaves 6 months of forward-return lookback through Nov 2025. As of May 2026, we have 6mo forward returns on every post in the window.

### Per-post evaluation
For each post:
1. Extract primary ticker via regex ($-prefixed first, then uppercase 2-5 letter tokens)
2. **Bug fix v2:** skip if primary ticker is in `{SPY, QQQ, IWM, DIA, VOO, VIX, VTI, CPI, ...}` — these are market commentary, not stock picks
3. **Bug fix v2:** flag tickers with length ≥5 OR start price <$5 as `otc_suspect` and exclude from alpha
4. Fetch yfinance forward return for ticker AND SPY over horizon (180 days default)
5. Alpha = ticker_return − SPY_return

### Per-author aggregation
- Group all posts by author
- Filter to authors with n_scored ≥ 5
- Compute mean alpha, hit rate, t-stat, std
- Rank by |t-stat|

### Walk-forward equivalent
We don't have a perfect train/test split here — but qualitative inspection of top candidates is the closest equivalent. **u/Xtianus21 (t=+2.06) was driven by ACHR +199%, and ACHR is now -40% YoY** — direct evidence that the in-sample alpha was concentrated and reversing.

### Bonferroni note
14 authors evaluated → Bonferroni threshold ≈ t > 3.1. Nothing clears strictly. Treat any |t| < 3 as suggestive, not certain.

## Known leakage / bias sources

| Source | Affects | Mitigation |
|---|---|---|
| **LLM training cutoff** | 10-K AI classifier (Haiku 4.5 trained through 2025) | Untested. Should re-classify with smaller/older models to compare. |
| **Survivorship in universe** | Both workflows (current S&P membership only) | Acknowledged. Would need point-in-time index for clean test. |
| **Edited posts** | Reddit data | Arctic Shift captures snapshots at archive time; edited-after-archive posts could mislead. Out of scope. |
| **Deleted posts** | Reddit data | Lost. Visible record skews toward survivors. |
| **OTC penny pumping** | Original Reddit leaderboard | Fixed in v2 via OTC suspect flag. |
| **Macro/index commentary** | Original Reddit leaderboard | Fixed in v2 via index-ticker exclusion. |

## What was NOT tested

These are gaps that should be filled before treating any finding as robust:

1. **Classifier prompt sensitivity.** All AI tone classification used a single prompt. Re-running with paraphrased prompts (and a smaller LLM) would test label stability.
2. **Transaction costs.** Backtest returns are gross. Retail execution costs would eat 5-10pp of any reported spread.
3. **Point-in-time index membership.** Currently uses 2026 S&P membership; should use historical membership.
4. **Cross-document leakage in LLM classifier.** If Claude has seen "Adobe was AI-threatened" in training data, it might classify Adobe's 10-K accordingly even though the text doesn't say that explicitly.

The Eisfeldt-Schubert-Zhang-Taska 2023 paper used O*NET task descriptions (no LLM in the loop) and produced their +5% AMH portfolio finding via a methodology much more resistant to LLM-training leakage. **That's the closest existing precedent, and it's a better-controlled experiment than ours.**
