---
title: "Finding 1: 10-K AI THREAT/OPPORTUNITY signal"
description: LLM-classified AI tone in 10-K risk disclosures predicts -24.66pp 365-day return spread (t = -2.48).
---

> **Headline:** Classifying companies' AI disclosures as THREAT vs OPPORTUNITY using an LLM separates a **-24.66 percentage point 365-day return spread** (t = -2.48). The signal is **invisible to bag-of-words** — pure keyword counts of "artificial intelligence" mentions failed walk-forward.

## What was tested

For 204 US-listed companies (S&P 500 + selected mid-caps), pulled their most recent 10-K from SEC EDGAR. Located all sentences mentioning AI / machine learning / LLM keywords. Sent those sentences to Claude Haiku 4.5 with this rubric:

- **THREAT** — explicitly says AI is a competitive threat, could erode their moat, substitute for their product, or decrease pricing power.
- **OPPORTUNITY** — investing in AI, deploying AI, sees AI as tailwind, AI is part of their product.
- **BOTH** — mixed.
- **NEUTRAL** — descriptive only.

Then matched the label to the stock's forward return at T+90/180/365 days vs SPY.

## The result

<div class="stat-grid">
<div class="stat-card">
  <span class="stat-value">-11.90%</span>
  <span class="stat-label">THREAT 365-day alpha (n=37)</span>
  <span class="stat-sub">t = -2.77 ✱</span>
</div>
<div class="stat-card">
  <span class="stat-value">+12.76%</span>
  <span class="stat-label">OPPORTUNITY 365-day alpha (n=59)</span>
  <span class="stat-sub">t = +1.42</span>
</div>
<div class="stat-card">
  <span class="stat-value">-24.66pp</span>
  <span class="stat-label">THREAT − OPPORTUNITY spread</span>
  <span class="stat-sub">t = -2.48 ✱</span>
</div>
</div>

| Horizon | THREAT α | OPPORTUNITY α | Spread | t-stat |
|---|---:|---:|---:|---:|
| 90d | -7.25% | -3.48% | -3.77pp | -1.07 |
| 180d | -9.67% | +2.59% | -12.26pp | -2.26 ✱ |
| **365d** | **-11.90%** | **+12.76%** | **-24.66pp** | **-2.48 ✱** |

## Why bag-of-words failed

The crude version of this — just counting how often a company mentions "AI" in their 10-K — was the first thing tested. **It did not survive walk-forward.** Pooled t-stat looked good (-3.31 at 90d) but train (≤2022) showed t=-0.71 and test (>2022) showed t=-0.94. The pooled significance was sample-aggregation, not signal stability.

**The signal lives in the semantic frame, not the keyword density.** A company saying "we use AI in our products" and a company saying "AI threatens our pricing power" both increase AI-keyword density. Only an LLM that reads the sentences can separate them.

## Sector breakdown

The THREAT signal replicates across sectors (consumer/health/industrial/mid-cap) but **NOT in tech** (where AI is the product) and is **reversed in finance** (where AI is a tailwind). This sector-conditional structure is exactly what you'd expect from a real economic signal, not a statistical artifact.

## Caveats — read before believing this

- **One closely-related paper just got retracted.** [Kim-Muhn-Nikolaev "Bloated Disclosures"](https://arxiv.org/abs/2306.10224), an LLM-on-10K paper much like ours, was withdrawn from arXiv after independent replication failed. Anyone in this space should be deeply skeptical of single-prompt, single-model findings, including ours.
- **Look-ahead leakage is plausible.** Claude Haiku 4.5 was trained on data through 2025. When it reads "Adobe says AI integrates into our products," it might be subtly biased by knowing Adobe stock got crushed. This alone could explain the entire signal. **Untested.**
- **Classifier stability is untested.** We ran one LLM with one prompt. Re-running with different phrasings could shift labels.
- **n is moderate.** THREAT n=37 is small. Multi-testing (4 labels × 3 horizons = 12 tests) would prefer t > 3.0; we have t=-2.77 at best.
- **Survivorship bias.** The 204-ticker universe is current S&P 500 + mid-caps. Companies that delisted between 2018-2026 aren't included.
- **Adobe is the famous counter-example.** ADBE was labeled OPPORTUNITY ("we use AI in our products") but fell **-55% over 365d** because the market viewed it as AI-threatened by Midjourney/DALL-E. The classifier reads *management's framing*, not market consensus. When the two diverge, the market wins.

## Distinct from Eisfeldt et al.

The closest published precedent is [Eisfeldt, Schubert, Zhang & Taska (2023) "Generative AI and Firm Values"](https://www.nber.org/papers/w31222), which builds an AMH (Artificial-Minus-Human) portfolio using workforce *task exposure* to gen AI. **Their approach measures structural labor exposure; ours classifies management's disclosure framing.** Both could be measuring the same underlying reality, but the mechanism is different. Our finding is best interpreted as adjacent to theirs, not novel.

## How to reproduce

Code: `~/.claude/skills/stock-10k-diff-backtest/scripts/llm_classify_ai.py`. Cache at `data/ai_classifications.json`. Run via:

```bash
uv run --with pandas --with numpy scripts/llm_classify_ai.py \
  --csv reports/r200_backtest.csv \
  --out reports/ai_semantic_v2.md \
  --threshold 0.1 --max-rows 300 --workers 6
```

Requires Claude Code OAuth (the `claude -p` CLI), no API key needed.
