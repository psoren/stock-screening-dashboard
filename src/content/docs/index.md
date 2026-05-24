---
title: Stock-screening research dashboard
description: Findings + methodology from a personal exploration of LLM-driven stock screening. Not financial advice.
---

> Personal exploration of whether LLMs can extract real signal from public stock-market disclosures (10-Ks, earnings releases, Reddit). Build infrastructure first, find honest findings second. **Not financial advice.**

## What this is

Over a couple of days I built a 5-skill pipeline for screening stocks using LLM-extracted features from public data sources, then ran it on:

- A 30-stock test list (decision support, not auto-trading)
- 200+ S&P 500 / S&P 400 companies (signal research)
- 15,175 r/wallstreetbets DD posts (caller-skill backtest)

The infrastructure is real (5 composable [Claude Code skills](https://docs.claude.com/en/docs/claude-code/skills)). The findings are real too — but more modest than the underlying methodology might suggest. This dashboard documents both.

## The two findings worth knowing

<div class="stat-grid">
<div class="stat-card">
  <span class="stat-value">-24.66pp</span>
  <span class="stat-label">365-day return spread</span>
  <span class="stat-sub">THREAT vs OPPORTUNITY semantic split of 10-K AI disclosures (t = -2.48). <a href="findings/ai-tone-signal/">Detail →</a></span>
</div>
<div class="stat-card">
  <span class="stat-value">22 / 9,722</span>
  <span class="stat-label">prolific WSB DD posters</span>
  <span class="stat-sub">across 2 years of all r/WSB DD posts. The "wisdom of WSB" population is much thinner than people think. <a href="findings/reddit-callers/">Detail →</a></span>
</div>
<div class="stat-card">
  <span class="stat-value">0</span>
  <span class="stat-label">stable alpha-generators identified</span>
  <span class="stat-sub">Even top-quintile WSB callers don't survive close inspection (one-shot thematic bets, OTC pumping, or methodology artifacts).</span>
</div>
</div>

## How to read this site

1. [**The 5-skill pipeline**](methodology/pipeline/) — what the infrastructure actually does
2. [**10-K AI tone signal**](findings/ai-tone-signal/) — the methodology that found the -25pp spread, plus the caveats that prevent acting on it yet
3. [**Reddit DD callers leaderboard**](findings/reddit-callers/) — what 15k WSB DD posts say about whether retail callers have skill (mostly: no)
4. [**Portfolio screener output**](findings/portfolio-screen/) — what the screener says about a specific 30-stock list right now
5. [**Discovery picks**](findings/discovery-picks/) — names surfaced from a Russell-1000-ish universe scan
6. [**Methodology + caveats**](methodology/caveats/) — what we got wrong, where the look-ahead leakage worries are, where the literature already covers what we (re-)discovered

## Honest disclaimer

This is a personal research project, not a product. The findings are statistically suggestive at best — sample sizes are small, multiple-testing corrections aren't fully applied, and at least one closely-related published paper ([Kim-Muhn-Nikolaev "Bloated Disclosures"](https://arxiv.org/abs/2306.10224)) was withdrawn after it failed independent replication. That should haunt any reader of the LLM-on-disclosures literature, including this one.

Don't trade on it. Read it, learn from the methodology, and replicate the parts you care about.

## Code

All code lives under `~/.claude/skills/` on the author's machine as 5 Claude Code skills:

- `stock-deep-analysis` — per-ticker fundamentals + 10-K + Reddit
- `stock-10k-diff-backtest` — research backbone (Lazy Prices replication + AI-tone classifier)
- `stock-pick-screener` — composes signals into BUY/HOLD/AVOID verdicts
- `stock-discovery` — Russell-1000-ish universe scanner
- `reddit-callers-analysis` — Arctic Shift API + per-user backtest

See [the pipeline page](methodology/pipeline/) for details.
