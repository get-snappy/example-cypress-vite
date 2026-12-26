# Cypress + Vite + Get Snappy Example

Demonstrates visual regression testing of a Vite + React + Tailwind CSS v4 app with **Cypress**, using a small `cy.snap()` custom command backed by `@get-snappy/dom-serialize` and Get Snappy's raw HTTP wire contract.

## Highlights

- Drop-in `cy.snap(name, opts)` custom command (`cypress/support/e2e.ts`) posting live serialized DOM to `POST http://localhost:4050/snappy-api/snapshot/:id`
- Responsive desktop (`1280x720`) and mobile (`375x812`) captures
- Interactive promo code form state preserved in dark mode

## Run Locally (No API Key Required)

```bash
npm install
npx get-snappy install-browsers
npm run snappy:dry-run
```
