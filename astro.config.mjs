import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// GitHub Pages will serve this site at https://<user>.github.io/stock-screening-dashboard/
// so set `base` accordingly. Override with SITE_BASE env var if hosting elsewhere.
const base = process.env.SITE_BASE || "/stock-screening-dashboard";
const site = process.env.SITE_URL || "https://psoren.github.io";

export default defineConfig({
  site,
  base,
  integrations: [
    starlight({
      title: "Stock-screening research dashboard",
      description:
        "Findings + methodology from a personal exploration of LLM-driven stock screening. Not financial advice.",
      sidebar: [
        { label: "Overview", slug: "" },
        {
          label: "Findings",
          items: [
            { label: "10-K AI THREAT/OPPORTUNITY signal", slug: "findings/ai-tone-signal" },
            { label: "Reddit DD callers leaderboard", slug: "findings/reddit-callers" },
            { label: "Portfolio screener (current run)", slug: "findings/portfolio-screen" },
            { label: "Discovery picks", slug: "findings/discovery-picks" },
          ],
        },
        {
          label: "Methodology",
          items: [
            { label: "The 5-skill pipeline", slug: "methodology/pipeline" },
            { label: "How signals were tested", slug: "methodology/backtest" },
            { label: "Caveats + what we got wrong", slug: "methodology/caveats" },
          ],
        },
        { label: "Background reading", slug: "background" },
      ],
      customCss: ["./src/styles/custom.css"],
    }),
  ],
});
