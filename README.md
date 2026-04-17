# FP&A Forecasting Agent — Dashboard

Interactive demo dashboard for the FP&A Forecasting Agent — part of the [NextGen Business Operations Intelligence Platform](https://nextgenbpo.app) AI Asset Library.

AI-driven continuous forecasting: driver-based models, scenario & sensitivity analysis, narrative generation, and exception-driven updates — all with full lineage from source system to board package.

## Tabs

1. **Process Flow** — Ingest → Model → Narrate → Publish workflow across every month-end cycle.
2. **Analysis** — KPI strip (MAPE, cycle time, scenario count), P&L line table, EBITDA driver chart, confidence donut.
3. **Agent Insight** — AI-generated findings on driver shifts, forecast drift, and scenario recommendations with confidence scores.
4. **Agents** — Canvas-animated multi-agent flowchart with simulation runner and agent roster.

## Tech

- Vanilla JS + HTML5 Canvas + SVG. No framework, no build step.
- DM Sans / DM Mono typography.
- Demo data in `data.js` (swap with live endpoint for production).

## Local development

```bash
python -m http.server 8080
# or
npx serve .
```

Open http://localhost:8080.

## Deploy

Push to GitHub and point Azure Static Web Apps / GitHub Pages at the `main` branch root. See `.github/workflows/azure-deploy.yml`.

## Demo data

Illustrative. Benchmark targets drawn from:

- Gartner FP&A Key Metrics (best-in-class forecast cycle < 5 days)
- McKinsey (AI-driven forecasts cut MAPE by 30–50%)
- The Hackett Group (driver-based planning reduces variance by 25%+)

## License

MIT
