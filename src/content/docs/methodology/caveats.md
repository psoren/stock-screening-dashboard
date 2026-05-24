---
title: Caveats + what we got wrong
description: An honest tally of methodology bugs, false leads, and where we landed vs. the actual literature.
---

> This page exists because too much "LLM stock screener" content presents results without the failures alongside them. The infrastructure works; the findings are real but modest; here's what *didn't* work, what *we got wrong along the way*, and where we stand relative to the published literature.

## What we got wrong (chronologically)

### Wrong: "Lazy Prices direction reversed in mega-caps"

Initial finding from pooled data: full-text 10-K cosine similarity → forward alpha showed a t=-3.39 spread, opposite direction to [Cohen-Malloy-Nguyen 2020](https://www.journals.uchicago.edu/doi/abs/10.1086/710302). Posted as a finding. Then ran walk-forward (train ≤2022, test >2022):
- Train t = -3.68 (very strong)
- Test t = +0.40 (gone, reverse direction)

**The "reversal" was a 2018-2022 phenomenon, not a stable signal.** Pooled t-stat was misleading.

**Lesson:** never trust a pooled backtest result without a held-out test set. This is the single most important methodological learning from the entire exercise.

### Wrong: "AI keyword spike predicts returns"

Initial finding: counting how often a company mentions "artificial intelligence" / "machine learning" / "generative AI" in their 10-K, then tracking forward returns. Pooled t=-3.31 at 90d, t=-3.40 with momentum control. Looked great.

Walk-forward killed it:
- Train (≤2022) t = -0.71
- Test (>2022) t = -0.94
- Direction consistent but no period significant on its own

**The pooled significance was sample-aggregation, not signal stability.** Bag-of-words AI keyword counts do not survive out-of-sample testing.

The version that *did* survive was the [LLM semantic classifier](../../findings/ai-tone-signal/) — but that's a much narrower claim than "AI keyword density matters."

### Wrong: "u/Badboyardie is a -10pp contrarian fade signal"

Found u/Badboyardie via the cross-mooner intersection — they appeared in 4 of 10 mooner pre-windows. Deep-dive showed t=-2.26 at n=62, mean alpha -9.83%. Looked actionable as a "fade their picks" strategy.

Then checked when they last posted: **April 23, 2023.** They stopped posting before the test could be applied forward. Real historical signal, but **untradeable** going forward.

**Lesson:** verify activity dates before treating any backtest signal as tradeable.

### Wrong: "Cross-mooner intersection identifies skilled callers"

The "u/Badboyardie appeared in 4 mooner pre-windows" finding above led to a hypothesis: users who show up across multiple winners are the skilled ones. The leaderboard showed this was wrong:

| User | n mooner appearances | Deep-dive t-stat | Hit rate |
|---|---:|---:|---:|
| u/Badboyardie | 4 | **-2.26** | 29% (low) |
| u/live_rabbits | 4 | -0.54 | 26% (low) |
| u/hardyrekshin | 3 | +0.88 | 41% (random) |

**These users showed up in many mooner windows because they POST a lot, not because they have skill.** Volume confounds with selection. The leaderboard's normalized t-stat is the right metric.

### Wrong: "u/Xtianus21 has +2.87 t-stat alpha, real skill"

Top of the v1 leaderboard. n=16 scorable posts, mean alpha +45%, hit rate 69%. Looked like the cleanest skill signal in the data.

Pulled their recent 2025-2026 posts:
- Their backtest "best call" was ACHR +199% (Archer Aviation, urban air mobility)
- They've kept posting ACHR through 2024-2026
- **ACHR is now -40% YoY and -7% over 6 months**
- They're holding (and pumping) a losing thesis

The +2.87 was driven by ONE early-entry thematic bet that has since reversed. Not stable skill.

### Wrong (v1 leaderboard): "u/benbutch76 has +19.38 t-stat"

100% hit rate across 14 posts. Impossibly clean. Inspection showed all their picks were OTC penny stocks (HLFFF, etc.). Two explanations:
1. They only post about already-moved penny stocks ("survivor bias")
2. Penny stocks have extreme volatility, my horizon happened to catch the up-side

Fixed in v2 by flagging tickers with length ≥5 chars or start price <$5 as `otc_suspect` and excluding from alpha. Most v1 "top callers" disappeared from v2.

### Wrong (v1 leaderboard): "u/DaddyDersch has -2.38 t-stat contrarian signal"

n=92 scored, 0% hit rate. Strong signal on paper.

Inspection: u/DaddyDersch posts daily macro/SPY/QQQ commentary, not stock picks. My "primary ticker" extractor was grabbing "CPI" (Consumer Price Index data discussion) and the CPI ticker happens to have near-zero correlation with SPY. So I was measuring "what's the alpha of CPI vs SPY" 92 times. Methodology artifact.

Fixed in v2 by excluding posts whose only primary tickers are index ETFs (SPY/QQQ/VIX/CPI). After fix, DaddyDersch's t=-25.73 in v2 still looks bad — but that's because my fix isn't complete, and their actual stock-pick portion is small enough that even after filtering, the signal is dominated by macro noise.

## What we got right

- **AI THREAT/OPPORTUNITY semantic split** does separate forward returns where bag-of-words can't. The infrastructure for this is real and reusable.
- **The 5-skill composable pipeline** works. Each piece can be invoked independently or composed.
- **Forward monitor for top callers** is a reasonable "passive research feed" approach — read what *the surviving candidates* post, don't trade on it.

## What we're behind on (literature-wise)

| Topic | We did | Published precedent (better) |
|---|---|---|
| AI tone vs. firm value | LLM-classify 10-K AI sentences as THREAT/OPP, measure forward alpha | [Eisfeldt-Schubert-Zhang-Taska 2023](https://www.nber.org/papers/w31222) — measures workforce *task exposure* to gen AI; methodology much more resistant to LLM-training leakage. |
| News sentiment → returns | (didn't do this) | [Lopez-Lira & Tang 2023](https://arxiv.org/abs/2304.07619) — 90% portfolio-day hit rate on news headline sentiment. |
| 10-K language change → returns | Cosine similarity, walk-forward (showed direction reversed then decayed) | Cohen-Malloy-Nguyen 2020 "Lazy Prices" — published positive direction. Recent retracted paper ([Bloated Disclosures](https://arxiv.org/abs/2306.10224)) attempted LLM extension; failed replication. |
| Survey of LLM-finance state | (reviewed) | [The New Quant (2025 survey)](https://arxiv.org/html/2510.05533v1) — comprehensive review of validated vs. overhyped LLM signals. Worth reading. |

## What we'd do next if we kept going

In priority order:

1. **Test classifier prompt sensitivity.** Re-classify the same 10-Ks with paraphrased prompts and a smaller LLM (Haiku 3.5). If labels flip > 20%, the AI tone signal is noise.
2. **Add insider Form 4 cluster monitoring** as a daily cron. Insider buys are timestamped at filing, so look-ahead leakage is structurally impossible.
3. **Walk-forward the AI tone signal more aggressively.** Currently the test set is small (filings >2022 only); we could re-train on 2018-2024 and test on 2025-2026 as fresh data accumulates.
4. **Drop bag-of-words / cosine entirely.** They didn't generalize. The future is semantic classification of specific question types (CFO-vs-CEO tone, accounting policy changes, customer concentration deltas).

## TL;DR for the skeptical reader

The infrastructure is real and reusable. The headline findings are statistically suggestive but not conclusively significant (no |t| > 3 with Bonferroni correction). The methodology is honest enough to surface its own bugs in v2. A recent closely-related paper got retracted, so the whole sub-field should be approached with care. **Don't trade on this. Read it, replicate what's useful, and trust the negative results (Reddit DD has no clean signal) more than the positive ones (AI tone signal needs validation).**
