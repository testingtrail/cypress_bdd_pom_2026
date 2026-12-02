# CLAUDE.md: project baseline

## Purpose
Interview showcase project for a **QA Engineer III** role (Cypress/TypeScript, Gherkin, POM, regression, CI, test strategy, mentoring). Keep the code **simple and readable**: clarity beats cleverness. It was originally a 2020 Cypress 5 JS project; it was modernized in Dec 2026.

## Stack (pinned in package.json)
- Cypress **^16.5** (requires **Node ≥22**; `.nvmrc` = 22)
- `@badeball/cypress-cucumber-preprocessor` ^28 + `@bahmutov/cypress-esbuild-preprocessor` + esbuild
- TypeScript **^5.9**, `strict`. Deliberately not 7.x (native-compiler port, tooling-compat risk).
- App under test: **https://www.saucedemo.com** (public demo; creds `standard_user` / `secret_sauce`)

## Local Node on this machine
Default `node` is 20.9 (too old). Node 22 is installed keg-only via Homebrew. Prefix commands with:
`export PATH="/opt/homebrew/opt/node@22/bin:$PATH"`

## Commands
- `npm install` / `npm ci`, `npx cypress verify`
- `npm run typecheck`: `tsc --noEmit`; must stay at 0 errors
- `npm test` (all, headless), `npm run cy:open`, `npm run test:chrome`
- `npm run test:smoke | test:regression | test:negative` (tag runs include .feature files only)
- `npm run test:login-cy`: only the plain spec `cypress/e2e/login.cy.ts`
- Custom tags: `npx cypress run --expose tags="@checkout and not @negative"`
- Report: `reports/cucumber-report.html`; failure screenshots: `cypress/screenshots/` (both git-ignored)

## Structure
- `cypress/e2e/*.feature`: Gherkin specs; `cypress/e2e/*.cy.ts`: plain Cypress specs (describe/it). `specPattern` lists both globs.
- `supportFile: false`: there is no `cypress/support/e2e.ts` and no custom commands (deliberately removed to keep fewer layers)
- `cypress/support/step_definitions/*.steps.ts`: global step defs (path set in package.json `cypress-cucumber-preprocessor.stepDefinitions`); `common.steps.ts` holds shared steps
- `cypress/pages/`: `BasePage` (abstract) + `LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage`; each file ends with `export const xPage = new XPage()` (no barrel/index.ts: removed to cut a layer). Import from the page file directly.
- `LoginPage.loginWithSession(userKey)`: cy.session login (cacheAcrossSpecs, validates `session-username` cookie), used by the "I am logged in as" step. Prefer page-object methods over new custom commands.
- `cypress/support/types.ts`: `User`, `Users`, `CustomerInfo`
- `cypress/fixtures/users.json`: users keyed by username
- `cypress.config.ts`: baseUrl, cucumber + esbuild setup, retries (run 2 / open 0), video off
- `.github/workflows/e2e.yml`: on push to main (i.e. merged PRs) / manual, NOT on pull_request (user's choice): npm ci → typecheck → cypress-io/github-action@v7 (chrome) → upload report (always) + screenshots (failure). Actions are on @v7.
- `cypress-bdd-interview-questions.html`: self-contained 30-question interview prep page (no external deps)

## Conventions (keep them)
- **Selectors**: `data-test` attributes only, through `BasePage.byTestId()`. No CSS classes or XPath.
- **POM**: pages perform actions and return elements; **assertions live in steps / `it()` blocks**. New page → extend `BasePage`, set `protected readonly path`, export one instance at the bottom of the file.
- **Typing**: use `typeIfPresent()` for inputs that may be empty (`cy.type('')` throws).
- **Steps**: import only `Given/When/Then` (+ `DataTable`) from `@badeball/cypress-cucumber-preprocessor`; there is no `And` export. Reuse steps across features via `common.steps.ts`. Use Cucumber Expressions (`{string}`, `{int}`, optional text `item(s)`), not regex.
- **Gherkin**: declarative business language, one behaviour per scenario, Background for preconditions, Scenario Outline for data variations, DataTables for structured input. Tags: feature-level `@login`/`@checkout`, scenario-level `@smoke`/`@regression`/`@negative`.
- **No hard waits** (`cy.wait(ms)`); rely on retry-ability.
- Test data in fixtures, not in steps.

## Gotchas
- `zero.webappsecurity.com` (the original target) is offline → migrated to SauceDemo.
- SauceDemo is a GitHub Pages SPA: deep links (e.g. `/inventory.html`) return **HTTP 404** and then redirect into the app, so `BasePage.visit()` uses `failOnStatusCode: false`.
- Tag filtering needs **`--expose tags=...`** (Cypress ≥15.10 "expose era"); `--env tags=` is silently ignored and runs everything.
- SauceDemo error banners are prefixed ("Epic sadface: ...", "Error: ..."), so assert with `contain.text`.
- Git remote: `origin` = https://github.com/testingtrail/cypress_bdd_pom_2026 (branch `main`).

## Verified state (2026-12-02)
`npm run typecheck` clean; `npm test` → 11/11 pass (login.feature 5, checkout.feature 3, login.cy.ts 3); `test:smoke` → 2; `test:negative` → 5.
