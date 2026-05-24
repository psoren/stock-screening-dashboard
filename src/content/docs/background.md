---
title: Background reading
description: Papers + surveys that frame where this project sits in the literature.
---

> If you read 5 papers from this list in order, you'll know more about LLM-driven equity research than most retail investors and quite a few junior analysts.

## Foundational papers (read in order)

1. **[Cohen, Malloy & Nguyen (2020) — "Lazy Prices"](https://www.journals.uchicago.edu/doi/abs/10.1086/710302)** · *Journal of Finance*
   The 10-K language-change → forward returns paper. Pre-LLM but methodologically foundational. ~22 bps/month spread between high-change and low-change filings in their 1996-2014 sample. We tried to extend this with LLMs and found the direction *reversed* in mega-cap 2018-2022 data, then decayed.

2. **[Lopez-Lira & Tang (2023) — "Can ChatGPT Forecast Stock Price Movements?"](https://arxiv.org/abs/2304.07619)**
   The paper that kicked off the LLM-equities wave. GPT-4 scoring news headlines → ~90% portfolio-day hit rate on initial reaction. Forthcoming in *Journal of Financial Economics*. We didn't replicate this directly but the conceptual framework (LLM-as-feature-extractor on unstructured text) underlies everything we did.

3. **[Eisfeldt, Schubert, Zhang & Taska (2023) — "Generative AI and Firm Values"](https://www.nber.org/papers/w31222)**
   The closest precedent to our AI tone signal — but from a different angle. They measure firms' *workforce task exposure* to gen AI (using O*NET task descriptions + ChatGPT-substitutability scores) and build an Artificial-Minus-Human portfolio that earned +5% in the two weeks after ChatGPT launched. **Better methodology than ours** because it sidesteps the LLM-training-leakage concern by using fixed task descriptions, not LLM-classified disclosures.

4. **[Kim, Muhn & Nikolaev — "Bloated Disclosures: Can ChatGPT Help Investors Process Information?" (RETRACTED)](https://arxiv.org/abs/2306.10224)**
   Chicago Booth working paper that used ChatGPT to summarize 10-Ks and proposed an "information bloat" measure. Was a heavily-publicized example of LLM-on-disclosures work. **Withdrawn from arXiv** when a co-author couldn't replicate the headline results. Read this one as a cautionary tale about the entire sub-field, including this dashboard.

5. **["The New Quant: A Survey of Large Language Models in Financial Prediction and Trading" (2025)](https://arxiv.org/html/2510.05533v1)**
   Recent comprehensive survey. Identifies validated signals (news/social sentiment, earnings call tone, FOMC tone, RAG-enhanced) and persistent issues (look-ahead leakage, lack of standardized benchmarks, evaluation practice often falling short of trading standards). Useful for situating any LLM-finance work.

## Adjacent / under-explored angles

- **[Hansen & Kazinnik (2023) — "Can ChatGPT Decipher Fedspeak?"](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4399406)** · LLMs classifying FOMC statements for rate-decision tone.
- **[Bybee (2023) — "The Ghost in the Machine"](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4625879)** · Using LLMs to *simulate* analyst belief formation.
- **BloombergGPT (Wu et al. 2023)** — 50B-parameter finance-pretrained model. Demonstrated domain pretraining helps, but no public trading-alpha demo.
- **FinGPT, FinMem, FinAgent** — open-source / academic finance LLM families. Multi-agent trading frameworks emerging.

## Why what we built isn't novel research

Reading the literature carefully: most of what we built was already in the published or commercial space. The infrastructure is real and useful for personal research, but **the headline finding (LLM-classified AI tone → -25pp spread) is closely adjacent to Eisfeldt et al. 2023, with a less rigorous methodology**. We didn't beat the literature; we partially rederived one finding in it.

The honest contribution of this project is the *negative result* on Reddit DD callers (no clean alpha-generators in 2 years of all WSB DD posts) and the *methodology validation* — the infrastructure can find both real positives and real negatives, which is what you want from a research tool.

## Where to read more

- [SSRN search "LLM stock prediction"](https://papers.ssrn.com/sol3/results.cfm?txtKey_Words=LLM+stock+prediction) — most cutting-edge finance work lives on SSRN before journals
- [arXiv q-fin.ST](https://arxiv.org/list/q-fin.ST/recent) — quantitative finance statistical theory, where LLM-finance preprints land
- [r/algotrading](https://reddit.com/r/algotrading) and [r/quant](https://reddit.com/r/quant) — practitioner discussion, mixed quality
- Marcos López de Prado, *Advances in Financial Machine Learning* — the canonical "how to not fool yourself with backtests" book. Pre-LLM but every chapter applies.
