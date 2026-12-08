# Gut vs Data

A working student prototype that helps young Lithuanian founders turn a market hunch into an evidence comparison, a small experiment, and a continue/change/stop decision.

## Run locally

For the easiest preview, open the included **gut-vs-data.html** file directly in a modern browser. It contains the complete interface and logic. Browser storage for local files varies by browser; use the local server below for consistent persistence.

Install Node.js 22 or newer, open this folder in a terminal, and run:

```sh
npm start
```

Open http://localhost:4173. No dependency installation, API keys, account or database is required. Serve the app over HTTP; opening index.html directly is not supported because it uses JavaScript modules.

```sh
npm run check
npm test
npm run build
```

## Demonstration

1. Keep or edit Baltic Loop's profile: a Lithuanian sustainable accessories brand.
2. Rank the UK, Germany and Sweden by instinct and record your assumptions.
3. Reveal the evidence ranking: Germany leads using the initial illustrative scores. Inspect all eleven criteria, change weights, mark missing evidence, and choose a market.
4. Write SWOT and a TOWS action. Set a hypothesis, €150 test budget, 14 days, 10 orders, €15 maximum acquisition cost, and 200 minimum visits.
5. Enter €150 spend, 250 visits and 10 orders: **Continue**. Try €100 spend, 250 visits and 2 orders: **Stop**. Record an evidence-based override if desired. Export a JSON project record.

## How scoring works

Six PESTEL criteria and five competitive-force criteria each use a favourable score of 1–5. Force criteria are phrased so higher is always more attractive. Weight options are 0–3. The score is sum(score × weight) / sum(weights for available scores). Unknown values are excluded, never replaced with zero. No known weighted evidence produces no score. Coverage is shown so missing evidence remains visible. Ties use alphabetical order; a tiny score gap should not be treated as a meaningful research finding.

**All supplied country scores and example SWOT entries are fictional teaching assumptions. They have no external research sources or collection dates. They must be replaced with relevant, sourced evidence before making a real investment decision.** Editing a company profile does not automatically change market scores. The app offers structured comparison, not automated market research or AI predictions.

## Decision rules

At the end of the user-managed test period:

1. Actual spend above the test budget → Stop.
2. When there are orders, acquisition cost above the agreed limit → Stop.
3. Traffic below the minimum → Change the test design; insufficient evidence.
4. Target orders met with acceptable acquisition cost → Continue with another small test.
5. Otherwise → Change the offer or audience.

Without orders, acquisition cost is unavailable. The app does not schedule or monitor the test automatically. An override records the founder's explanation and retains the original recommendation. This prototype assumes at most one order per visitor.

## Course theory

| Theory | Application |
| --- | --- |
| PESTEL and Five Forces | Weighted evidence comparison |
| SWOT → TOWS | Editable diagnosis translated into a concrete test action |
| Rumelt | Diagnosis, guiding policy and coherent action prompts |
| Mintzberg | Original hypothesis and actual results retained for reflection |
| Rogers | A focused early-adopter segment for the first experiment |
| Escalation of commitment | Pre-agreed stop rules and documented overrides |

## Files and privacy

- `index.html`, `styles.css`: responsive interface and layout.
- `app.js`: forms, browser storage, rendering and JSON export.
- `model.js`: editable demonstration data, scoring and decision rules.
- `server.js`: dependency-free local preview server.
- `build.js`: rebuilds the standalone `gut-vs-data.html` after source changes.
- `tests/model.test.js`: automated decision and scoring checks.

Project details stay in localStorage on this browser, with no server submission, login, telemetry or analytics. Anyone with access to this browser profile can see them. Reset clears this project's saved state. Google Fonts is an optional external stylesheet request; system fonts work if unavailable. JSON export is a downloadable record; import and multi-user sync are not implemented.

## Put it on GitHub

Create an empty repository named `gut-vs-data`. From this folder, run the following with your own repository URL:

```sh
git init -b main
git add .
git commit -m "Build Gut vs Data prototype"
git remote add origin https://github.com/YOUR-USERNAME/gut-vs-data.git
git push -u origin main
```

The included GitHub Actions workflow runs syntax checks and model tests on pushes and pull requests. The static files can also be hosted on GitHub Pages: configure deployment from the main branch and root folder in repository Settings → Pages. Enable Pages only when you want a public demonstration; deployment is not performed automatically by this project.

## Team backlog

- [ ] Observe three founders or student teams using the full journey.
- [ ] Replace demo scores with product-specific research, source URLs, dates and confidence.
- [ ] Add evidence notes and an import flow for exported projects.
- [ ] Lock a dated test plan and preserve multiple experiment rounds.
- [ ] Add custom countries and user-defined criteria.
- [ ] Evaluate whether the scoring and evidence explanations are understandable.

No open-source license is assigned automatically. The team should choose one before inviting external reuse.
