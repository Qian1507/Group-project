# 🧪 End-to-End Tests (Playwright)

## 1. Overview

This directory contains the End-to-End (E2E) test suite for the application using [Playwright](https://playwright.dev/).
The tests simulate real user behavior across the UI to ensure system reliability from frontend to backend integration.

### Project Structure

```text
fixtures/
  auth.setup.ts               # Authentication setup & reusable fixtures
  admin.storageState.json     # Pre-auth state (Admin)
  employee.storageState.json  # Pre-auth state (Employee)
  partner.storageState.json   # Pre-auth state (Partner)
  index.ts                    # Shared fixture exports

pages/
  BasePage.ts                 # Base page object (shared helpers)
  LoginPage.ts
  DashboardPage.ts
  SideMenu.ts
  AdminPage.ts
  NewsPage.ts
  OrdercentralPage.ts
  SearchPage.ts
  SupplierContactsPage.ts
  SupportPage.ts
  BenefitWindowPage.ts
  ManualsPage.ts
  MarketCalendarPage.ts

specs/
  auth/login.spec.ts
  sidemenu/sidemenu.spec.ts
  (feature-based test specs)

testData/
  users.ts                    # Non-sensitive test accounts & roles

Root:
  playwright.config.ts        # Playwright configuration
  package.json                # Scripts & dependencies
  .gitignore                  # Ignore test artifacts & env files
  .env.example                # Environment template
```

---

## 2. Prerequisites

Ensure the following are installed:

- Node.js (LTS recommended)  
- npm / pnpm / yarn  
- Backend running locally  
- Frontend running locally  

Refer to:

- `backend/README.md`  
- `frontend/README.md`

---

## 3. Environment Variables

### 3.1 Setup

Copy the example file:

```bash
cd playwright
cp .env.example .env
```

### 3.2 Configuration

In `.env`:

```env
BASE_URL=http://localhost:5173
```

Used in `playwright.config.ts` and/or tests:

```ts
const baseURL = process.env.BASE_URL;
```

### 3.3 Rules

- ❌ Never commit `.env`  
- ✅ Only `.env.example` is tracked in Git  
- ❌ Never store secrets or production credentials in test code or env files

---

## 4. Install Dependencies

From the Playwright folder:

```bash
cd playwright
npm install
npx playwright install
```

This installs npm dependencies and required browser binaries.

---

## 5. Running Tests

Run all tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test specs/auth/login.spec.ts
```

Run a feature group:

```bash
npx playwright test specs/sidemenu/sidemenu.spec.ts
```

Interactive UI mode:

```bash
npx playwright test --ui
```

Debug mode:

```bash
npx playwright test --debug
```

---

## 6. Test Output

Playwright generates artifacts such as traces, screenshots, videos, and an HTML report.

Typical output folders:

- `playwright-report/`  
- `test-results/`

These folders can be collected as artifacts in CI.

---

## 7. CI Integration (Azure DevOps / GitHub Actions)

Playwright supports parallel execution by default in CI.

Standard CI pipeline steps:

1. Checkout repository  
2. Setup Node.js  
3. `cd playwright`  
4. Install dependencies  
5. Install Playwright browsers  
6. Start backend + frontend  
7. Run tests

Example CI script:

```bash
cd playwright
npm ci
npx playwright install --with-deps
npx playwright test --reporter=html
```

Environment in CI:

- Provide environment variables via pipeline configuration, e.g.:

  ```bash
  BASE_URL=https://staging.example.com
  ```

Best practices in CI:

- Run tests in headless mode only  
- Enable retry on failure (for flaky tests)  
- Store test reports as artifacts  
- Do **NOT** use production credentials  

---

## 8. Best Practices

✔ **Test design**

- One feature per spec file  
- Use the Page Object Model (POM) pattern  
- Avoid duplication in selectors

✔ **Stability**

- Avoid hard sleeps (`waitForTimeout`)  
- Prefer explicit waits like `locator.waitFor()`  
- Use retries for flaky tests only in CI, not locally

✔ **Maintainability**

- Keep `testData/` separate from logic  
- Reuse fixtures instead of duplicating login steps  
- Keep selectors centralized in Page Objects

---

## 9. Common Pitfalls

| Issue                           | Cause                          |
|--------------------------------|--------------------------------|
| Tests fail in CI but pass local| Missing env variables / BASE_URL |
| Flaky tests                     | Improper waits / hard sleeps  |
| Broken login state              | Expired or mismatched `storageState` |
| Wrong base URL                  | Misconfigured `.env`          |

---

## 10. Summary

This E2E test suite is designed to:

- Validate full user flows  
- Ensure frontend + backend integration  
- Run reliably in CI/CD pipelines  
- Support scalable, feature-based test growth  

## 11. Test Strategy

- Smoke-level E2E tests can be run on PRs to validate critical flows (e.g. login, main navigation).
- Full E2E suites can be scheduled to run periodically in CI (e.g. nightly) as the project grows.
- Critical paths (login, navigation) are prioritized when adding new tests.
- Flaky tests should be identified, temporarily quarantined in CI, and then fixed as part of maintenance.