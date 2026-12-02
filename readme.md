# Cypress + Cucumber (BDD) + TypeScript + Page Object Model

![Cypress](https://img.shields.io/badge/Cypress-16.x-17202C?logo=cypress)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Cucumber](https://img.shields.io/badge/Cucumber-Gherkin-23D96C?logo=cucumber&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-22%2B-339933?logo=node.js&logoColor=white)
![CI](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)

An end-to-end test automation framework that shows modern (2026) practices for **Cypress**, **BDD with Gherkin/Cucumber**, **TypeScript** and an **object-oriented Page Object Model**. CI runs it on every merge to `main`.

The application under test is [SauceDemo](https://www.saucedemo.com), a public demo e-commerce site. The suite covers:

| Feature | Scenarios | Tags |
|---|---|---|
| `login.feature` | Valid login, plus a Scenario Outline with 4 rejected logins (locked-out user, wrong password, empty username, empty password) | `@login @smoke @negative @regression` |
| `checkout.feature` | Full purchase, cart badge count, checkout validation | `@checkout @smoke @negative @regression` |
| `login.cy.ts` (plain Cypress, no Gherkin) | Valid login with extra checks (URL, title, 6 products, session cookie, empty cart), logout, locked-out user | none |

---

## Table of contents
1. [Tech stack](#1-tech-stack)
2. [Prerequisites (step by step)](#2-prerequisites-step-by-step)
3. [Installation](#3-installation)
4. [Running the tests](#4-running-the-tests)
5. [Project structure](#5-project-structure)
6. [Architecture: how it works](#6-architecture-how-it-works)
7. [Writing Gherkin: conventions](#7-writing-gherkin-conventions)
8. [Continuous Integration (GitHub Actions)](#8-continuous-integration-github-actions)
9. [How this project maps to a QA Engineer role](#9-how-this-project-maps-to-a-qa-engineer-role)
10. [Troubleshooting](#10-troubleshooting)

---

## 1. Tech stack

| Tool | Version | Purpose |
|---|---|---|
| [Cypress](https://www.cypress.io) | ^16.5 | E2E test runner |
| [@badeball/cypress-cucumber-preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor) | ^28 | Runs `.feature` files (Gherkin) in Cypress, tag filtering, HTML report |
| [@bahmutov/cypress-esbuild-preprocessor](https://github.com/bahmutov/cypress-esbuild-preprocessor) + esbuild | ^2.2 / ^0.28 | Fast bundler for TypeScript + feature files |
| TypeScript | ^5.9 | Type-safe test code |
| Node.js | **22 or newer** | Runtime (Cypress 16 requires Node 22+) |
| GitHub Actions | n/a | CI on every merge to `main` |

---

## 2. Prerequisites (step by step)

### 2.1 Check if Node.js and npm are installed
Open a terminal and run:

```bash
node -v
npm -v
```

- If you see `v22.x.x` (or higher) and an npm version, go to [step 2.3](#23-check-git).
- If you get `command not found`, or the Node version is **lower than 22**, continue with step 2.2.

### 2.2 Install Node.js 22+
Pick **one** option.

**Option A: nvm (recommended, lets you switch Node versions per project)**
```bash
# macOS / Linux: install nvm (see https://github.com/nvm-sh/nvm for the latest command)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh | bash
# restart the terminal, then from the project folder:
nvm install      # reads the version from .nvmrc (22)
nvm use
```
Windows users can use [nvm-windows](https://github.com/coreybutler/nvm-windows).

**Option B: Homebrew (macOS)**
```bash
brew install node@22
# node@22 is "keg-only", so add it to your PATH (zsh):
echo 'export PATH="/opt/homebrew/opt/node@22/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

**Option C: official installer.** Download the LTS installer from <https://nodejs.org>.

Check it again:
```bash
node -v   # v22.x.x or newer
npm -v    # 10.x or newer
```

### 2.3 Check Git
```bash
git --version
```
If it is missing, install it from <https://git-scm.com> (on macOS, `xcode-select --install` also works).

### 2.4 (Optional) Editor
VS Code with the **Cucumber (Gherkin) Full Support** extension, which gives "go to step definition" from `.feature` files.

---

## 3. Installation

```bash
# 1. Get the code
git clone https://github.com/testingtrail/cypress_bdd_pom_2026.git
cd cypress_bdd_pom_2026

# 2. Install every dependency listed in package.json
npm install          # or `npm ci` for a clean, lockfile-exact install (what CI uses)

# 3. Check that the Cypress binary downloaded and can start
npx cypress verify

# 4. Check the TypeScript code compiles with no errors
npm run typecheck
```

`npm install` reads `package.json` and installs:
- `cypress`: the test runner. Its first install also downloads the Cypress app (~500 MB) into a cache folder.
- `@badeball/cypress-cucumber-preprocessor`: Gherkin/Cucumber support.
- `@bahmutov/cypress-esbuild-preprocessor` + `esbuild`: bundling.
- `typescript` + `@types/node`: type checking.

---

## 4. Running the tests

| Command | What it does |
|---|---|
| `npm run cy:open` | Opens the interactive Cypress app (pick a browser, click a `.feature` to run it, time-travel debugging) |
| `npm test` | Runs **all** specs (features + `.cy.ts`) headless in Electron |
| `npm run test:chrome` | Runs all specs headless in Chrome |
| `npm run test:smoke` | Runs only scenarios tagged `@smoke` |
| `npm run test:regression` | Runs only `@regression` scenarios |
| `npm run test:negative` | Runs only `@negative` scenarios |
| `npm run test:login-cy` | Runs only the plain Cypress spec `cypress/e2e/login.cy.ts` |
| `npm run typecheck` | TypeScript compile check (`tsc --noEmit`) |

**Custom tag expressions** (Cucumber tag-expression syntax):
```bash
npx cypress run --expose tags="@checkout and not @negative"
npx cypress run --expose tags="@smoke or @negative"
```
> Since Cypress 15.10 the preprocessor reads tags from `--expose`; the older `--env tags=...` no longer filters.
> Tag runs only include `.feature` files. Plain `.cy.ts` specs have no tags, so they are skipped.

**One feature only:**
```bash
npx cypress run --spec cypress/e2e/login.feature
```

**Reports and artifacts**
- `reports/cucumber-report.html`: the Cucumber HTML report (features, scenarios, steps, durations).
- `cypress/screenshots/`: screenshots taken automatically when a test fails.

---

## 5. Project structure

```
cypress_bdd_pom/
├── .github/
│   └── workflows/
│       └── e2e.yml                 # CI: typecheck + Cypress on every merge to main
├── cypress/
│   ├── e2e/                        # SPECS
│   │   ├── login.feature           #   Gherkin (business language)
│   │   ├── checkout.feature        #   Gherkin
│   │   └── login.cy.ts             #   plain Cypress describe/it, no Gherkin
│   ├── pages/                      # PAGE OBJECTS (OOP)
│   │   ├── BasePage.ts             #   abstract base class: visit(), byTestId(), title(), errorMessage()
│   │   ├── LoginPage.ts            #   extends BasePage; login() + loginWithSession()
│   │   ├── InventoryPage.ts        #   extends BasePage
│   │   ├── CartPage.ts             #   extends BasePage
│   │   └── CheckoutPage.ts         #   extends BasePage
│   ├── support/
│   │   ├── step_definitions/       # STEP DEFINITIONS (glue between Gherkin and page objects)
│   │   │   ├── common.steps.ts     #   steps reused by several features
│   │   │   ├── login.steps.ts
│   │   │   └── checkout.steps.ts
│   │   └── types.ts                # shared TS interfaces (User, CustomerInfo)
│   └── fixtures/
│       └── users.json              # test data (demo users)
├── cypress.config.ts               # Cypress config (baseUrl, spec patterns, cucumber + esbuild, retries)
├── tsconfig.json                   # TypeScript config (strict mode)
├── package.json                    # dependencies, npm scripts, cucumber preprocessor config
├── .nvmrc                          # Node version (22) for nvm and CI
├── .gitignore
├── cypress-bdd-interview-questions.html   # 30 interview Q&As (open in a browser)
├── CLAUDE.md                       # project context for AI assistants
└── readme.md
```

---

## 6. Architecture: how it works

### 6.1 The flow of one step

```
login.feature            When I log in as "standard_user"
      │  (Cucumber expression match)
      ▼
login.steps.ts           When('I log in as {string}', (userKey) => loginPage.login(...))
      │  (calls an intent-level method)
      ▼
LoginPage.ts             login(username, password) { typeIfPresent(...); click(...) }
      │  (uses helpers inherited from BasePage)
      ▼
BasePage.ts              byTestId('username') → cy.get('[data-test="username"]')
      │
      ▼
Cypress                  drives the browser, retries until the element is ready
```

### 6.2 Page Object Model (OOP)

```
                ┌─────────────────────────────┐
                │   «abstract» BasePage       │
                │ # path: string (abstract)   │
                │ + visit()                   │
                │ + title()                   │
                │ + errorMessage()            │
                │ # byTestId(id)              │
                │ # typeIfPresent(id, value)  │
                └──────────────┬──────────────┘
          ┌───────────────┬────┴─────────┬────────────────┐
   LoginPage            InventoryPage    CartPage       CheckoutPage
   + login()            + addProduct()   + items()      + fillCustomerInfo()
   + loginWithSession() + cartBadge()    + checkout()   + finish()
                        + openCart()                    + confirmationHeader()
```

OOP concepts in use:
- **Abstraction**: `BasePage` is `abstract`, and every page must define its own `path`.
- **Inheritance**: every page `extends BasePage` and reuses `visit()`, `byTestId()` and so on.
- **Encapsulation**: selectors and helpers are `protected`/`private`. Steps only call intent-level methods like `login()`, never raw selectors.
- **Single shared instance**: each page file exports its class *and* one ready-made instance (`export const loginPage = new LoginPage()`), so tests import the instance directly: `import { loginPage } from '../../pages/LoginPage'`.
- **One layer, two test styles**: the Gherkin step definitions *and* the plain spec `login.cy.ts` use the same page objects.

Design rules:
1. Page objects **do actions and return elements**. **Tests do the assertions** (`.should(...)`), in steps or in `it()` blocks.
2. Selectors use dedicated `data-test` attributes, which survive CSS and text changes.
3. No hard waits (`cy.wait(2000)`). Cypress retries queries and assertions automatically.

### 6.3 Session caching
`loginPage.loginWithSession('standard_user')` (in `pages/LoginPage.ts`) logs in through the UI **once**, and `cy.session` caches the cookies and storage. Later scenarios restore the session in milliseconds instead of repeating the login. Login is still tested directly in `login.feature` and `login.cy.ts`.

This used to be a custom command (`cy.loginAs`). As a page-object method it needs no `support/commands.ts`, no `declare global` typing and no support file (`supportFile: false` in `cypress.config.ts`), so there is one less layer to learn.

### 6.4 Plain Cypress spec (no Gherkin)
`cypress/e2e/login.cy.ts` shows the same kind of test written with Mocha `describe`/`it`. Use Gherkin when business people read or write the scenarios. Use plain specs for technical checks, such as cookies or UI details, that don't need business language. Two things make it run alongside the features:
- `specPattern` in `cypress.config.ts` lists both `cypress/e2e/**/*.feature` and `cypress/e2e/**/*.cy.ts`.
- esbuild bundles `.ts` files natively, so no extra preprocessor is needed. Data comes from a static `import users from '../fixtures/users.json'`, which TypeScript types automatically and which needs no `cy.fixture().then()`.

### 6.5 Test data
Credentials live in `cypress/fixtures/users.json`, so features only reference a user *by name*. In a real project, secrets come from CI secrets or environment variables, never from committed files. These are SauceDemo's public demo credentials.

---

## 7. Writing Gherkin: conventions

- **Declarative, not imperative.** Describe *behaviour*, not clicks.
  - ✅ `When I log in as "standard_user"`
  - ❌ `When I type "standard_user" in the #user-name field and click the login button`
- **One behaviour per scenario**, with a name that states the expected outcome.
- **`Background`** for shared preconditions, kept short.
- **`Scenario Outline` + `Examples`** when the *same* behaviour runs with different data (see the negative login cases).
- **DataTables** to pass structured data to a single step (customer details, a list of products).
- **Tags** for selection and reporting: `@smoke` (critical path, fast), `@regression`, `@negative`, plus feature tags (`@login`, `@checkout`).
- **No UI details, waits or selectors** in feature files.
- In step definitions, import only `Given`, `When` and `Then`. `And`/`But` are valid in `.feature` files and match any keyword.

---

## 8. Continuous Integration (GitHub Actions)

`.github/workflows/e2e.yml` runs on:
- every push to **main**, which includes every **merged pull request**,
- manual runs (**Actions → E2E Tests → Run workflow**).

Pipeline steps:
1. Checkout the code.
2. Set up Node, taking the version from `.nvmrc`, with an npm cache.
3. `npm ci`
4. `npm run typecheck`, which fails fast on TypeScript errors.
5. `cypress-io/github-action` runs all features in Chrome. Failed tests are retried up to 2 times in CI (`retries.runMode`).
6. Upload the **Cucumber HTML report** (always) and **screenshots** (on failure) as build artifacts.

`concurrency` cancels an outdated run when a newer commit lands on `main`.

### Repository
The code lives at <https://github.com/testingtrail/cypress_bdd_pom_2026>. It was published with:
```bash
git init
git add .
git commit -m "Cypress BDD POM framework"
git branch -M main
git remote add origin https://github.com/testingtrail/cypress_bdd_pom_2026.git
git push -u origin main
```
Typical flow: work on a branch → open a pull request → merge it into `main`, which triggers the workflow (see the **Actions** tab). To also run the tests *before* merging, add `pull_request:` back under `on:` in `e2e.yml` and make `cypress` a required status check (**Settings → Branches**).

---

## 9. How this project maps to a QA Engineer role

| Responsibility / qualification | Where it shows in this project |
|---|---|
| Cypress automation with TypeScript | Whole framework is TypeScript (`strict`), Cypress 16 |
| Write and review Gherkin feature files | `cypress/e2e/*.feature`: declarative style, Background, Outline, DataTables, tags ([section 7](#7-writing-gherkin-conventions)) |
| Scenario testing, positive and negative | `@negative` scenarios: locked-out user, wrong password, required fields |
| Regression testing | `@regression` tag + `npm run test:regression`; CI runs on every merge to `main` |
| Monitor automation runs, log issues | CI artifacts: HTML report + failure screenshots; retries flag flaky tests |
| Testing pyramid, balanced strategy | E2E covers critical user journeys only (`@smoke`); details are pushed to lower levels (see interview Q&A) |
| Mentoring and improving Cypress practices | Readable POM rules, conventions in this README, `CLAUDE.md`, Q&A page |
| CI/CD (Jenkins, Azure) | GitHub Actions here. The same `npm ci && npm run typecheck && npm test` steps port directly to a Jenkins or Azure DevOps pipeline |
| Security-minded testing | Negative auth cases (locked accounts, bad credentials); no secrets in feature files |
| Black-box and white-box | Black-box: behaviour-driven features. White-box: typed page objects and knowledge of the app's session cookie used in `cy.session` validation |

---

## 10. Troubleshooting

| Problem | Fix |
|---|---|
| `Cypress requires Node.js 22...` or engine errors | `node -v` must show 22+. Run `nvm use`, or see [step 2.2](#22-install-nodejs-22) |
| `Cypress binary missing` / `cypress verify` fails | `npx cypress install`, or clear the cache with `npx cypress cache clear && npx cypress install` |
| `--env tags=@smoke` runs every scenario | Use `--expose tags=@smoke` (Cypress 15.10+) |
| `cy.visit()` fails with 404 on SauceDemo | SauceDemo is a GitHub Pages SPA: deep links return 404 and then redirect. `BasePage.visit()` uses `failOnStatusCode: false` on purpose |
| `cy.type()` fails with empty string | Use `typeIfPresent()` from `BasePage`. Cypress refuses to type `''` |
| Step is "undefined" in Cypress | Check the text matches the Cucumber expression exactly, and that the file is under `cypress/support/step_definitions/` |
