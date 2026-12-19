# Portfolio Content Dashboard

Edit any copy, metric, link, ADR, principle, or section item directly in GitHub's browser UI—no local setup or third-party CMS required.

## Edit Any Page in 3 Clicks

1. **Open** the JSON file for the route you want to update from the table below.
2. **Click the pencil icon** (*Edit this file*) in GitHub's web UI and update the text.
3. **Commit directly to `main`** (*Commit changes...*).

Committing any edit to `main` automatically runs CI validation (`npm run build`) and publishes to `https://portfolio.ankul.co.in/` in ~60 seconds. If a JSON syntax error or missing required field is introduced, the build fails safely without overwriting the live site.

## Content Map

| Live Route | What You Can Edit | Direct GitHub File |
| :--- | :--- | :--- |
| `/` | Hero headline, bio, 4-metric impact strip, 3 flagship proof cards, leadership bridge pillars, career snapshot | [`./home.json`](./home.json) |
| `/about` | Intro, education, Acko / Snapdeal / Nagarro roles & bullets, Open-Source & AI card, leadership impact, how I lead, technical depth, connect | [`./about.json`](./about.json) |
| `/architecture-decisions` | Page intro, all 5 ADRs (`ADR-01`–`ADR-05`), KPIs, context, rejected options, decisions, outcomes, trade-offs, diagram labels | [`./architecture.json`](./architecture.json) |
| `/leadership-principles` | Page intro, 5 numbered principles (`01`–`05`), operating rules, 4 Operating Cadence cards | [`./leadership.json`](./leadership.json) |
| `/projects/agent-factory` | Hero badge/intro, repo stats, pipeline stages, Tier 1 vs. Tier 2 cards, screenshots (`System in Action`), `Key Capabilities`, guardrails, outcomes/lessons, Exploration Lab (`In Design`) | [`./agent-factory.json`](./agent-factory.json) |
| Global (all routes) | Site title/description, OG image, brand name, resume PDF path, email/LinkedIn/GitHub links, header nav labels, footer availability copy | [`./site.json`](./site.json) |

> **Notes:** Do not rename section `id` fields in JSON without updating the matching anchor in [`../config/navigation.ts`](../config/navigation.ts). [`./site.json`](./site.json) drives the header, footer, resume link, and copy-email button site-wide.
