# stock-screening-dashboard

Astro Starlight site documenting findings from a personal LLM-driven stock-screening exploration. Deployed to GitHub Pages at `https://<user>.github.io/stock-screening-dashboard/`.

Not financial advice. Read [the caveats](src/content/docs/methodology/caveats.md) first.

## Local development

```bash
npm install
npm run dev
```

## Build + deploy

GitHub Actions workflow at `.github/workflows/deploy.yml` builds + deploys to GitHub Pages on every push to `main`. After the first deploy, enable Pages via repo Settings → Pages → Source: "GitHub Actions".

## What's here

- [`src/content/docs/index.md`](src/content/docs/index.md) — landing
- [`src/content/docs/findings/`](src/content/docs/findings/) — the actual results (4 pages)
- [`src/content/docs/methodology/`](src/content/docs/methodology/) — pipeline architecture + how signals were tested + caveats
- [`src/content/docs/background.md`](src/content/docs/background.md) — paper recommendations

## Related

- Code lives in `~/.claude/skills/` as 5 Claude Code skills (not this repo).
- Findings + per-run reports live in the author's obsidian vault at `~/obsidian/parker/projects/stock-screening/`.
- This dashboard is the public-facing explainer; the obsidian hub is the private working notes.
