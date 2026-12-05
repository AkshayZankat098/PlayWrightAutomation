# Playwright Automation Framework

A JavaScript Playwright framework for Sauce Demo UI tests, TodoMVC UI tests, and Restful Booker API tests. App-specific tests and page objects stay separate, while shared app metadata, fixtures, and API helpers avoid copy-paste.

## Setup

Requirements: Node.js 20 or newer and npm.

```bash
npm ci
npx playwright install chromium
cp .env.example .env
```

The framework has defaults for the public demo URLs and their public demo accounts. You can override them in `.env` for a different environment. Do not put private credentials in source control; CI values can be supplied through GitHub Actions variables and secrets.

## Run tests

```bash
npm test
npm run test:smoke
npm run test:api
npm run lint
npm run format:check
npm run test:report
```

The default test run selects every configured app. Select one app with `APP`:

```bash
APP=todomvc npx playwright test .
APP=saucedemo npx playwright test .
APP=restful-booker npx playwright test .
```

In PowerShell:

```powershell
$env:APP = 'todomvc'
npx playwright test .
```

Select an individual project or tag:

```bash
npx playwright test --project=todomvc-ui
npx playwright test --project=restful-booker-api
npx playwright test --grep @smoke
npx playwright test --grep @regression
npx playwright test --grep @standard_user
npx playwright test --grep @locked_out_user
npx playwright test --grep @problem_user
npx playwright test --grep @performance_glitch_user
```

The standard, locked-out, problem, and performance-glitch Sauce Demo roles are selectable with `--grep` using their role tags. Login rejection tests run without saved authentication state.

## Framework layout

```text
config/
  apps.js                          App URLs, roles, tags, and demo credentials
pages/
  Saucedemo_POMs/                  Sauce Demo page objects
  TodoMVC_POMs/                    TodoMVC page object
tests/
  fixtures/                        Role-aware UI and API fixtures
  Saucedemo_Tests/                 Sauce Demo UI scenarios
  TodoMVC_Tests/                   TodoMVC UI scenarios
  RestfulBooker_Tests/             REST API scenarios
  triage/                           Corrected flaky-test example
test-data/
  booking.json                     Request data, without credentials
utils/
  booking.schema.js                Runtime response schemas
  RestfulBookerClient.js            Reusable authenticated API client
playwright.config.js                App selection, projects, and reporting
docs/                               Assignment reports and AI-use note
```

## Design and execution

- `config/apps.js` defines each app's base URL, roles, and tags. `APP` selects one app or `all`; the Playwright config creates matching UI or API projects.
- Page objects own the locators and actions for their applications. Test files focus on scenarios and web-first assertions.
- The Sauce Demo worker fixture logs in once per role per worker, saves `storageState` under Playwright's ignored `test-results` output, and reuses it for isolated test contexts.
- Login failure and protected-page tests use the regular unauthenticated Playwright page fixture.
- The API fixture creates a reusable Restful Booker client and test booking data. Generated booking records are deleted during fixture teardown, including when a test fails.
- Zod schemas validate API response shapes. API scenarios cover create, read, PUT, PATCH, delete, invalid token, invalid payload, and missing ID.
- UI and API tests run in separate projects. Each UI test receives an isolated context and independent tests can run in parallel.
- Screenshots, video, and traces are retained on failure. The HTML report is written to `reports/`.

## Adding a third application

1. Add its base URL, role names, and supported tags to `config/apps.js`, and add URL/credential environment variables to `.env.example`.
2. Add its page objects under `pages/<App>_POMs/`; keep selectors and browser actions in those classes.
3. Add tests under `tests/<App>_Tests/` and use the built-in Playwright `page` fixture or create a small app-specific fixture if setup is shared.
4. Add an app project and `APP` selection branch in `playwright.config.js`. Use a separate project for an API-only app.
5. Add the app's test environment variables to GitHub repository variables/secrets, then include its smoke tests in the PR workflow if appropriate.
6. Document its setup and run command here, add meaningful `@smoke`/`@regression` tags, and run lint, formatting, and the app-specific tests.

## CI and reports

GitHub Actions runs lint and format checks, then smoke tests for pull requests and the full suite on pushes, nightly, or manual dispatch. The workflow caches npm dependencies and uploads the HTML report and failure artifacts. Configure the environment variables and secrets listed in `.env.example` in repository settings before running the full workflow.

The [GitHub Actions workflow runs](https://github.com/AkshayZankat098/PlayWrightAutomation/actions/workflows/playwright.yml) are the place to view a CI report and artifacts. Configure GitHub Pages for the optional report deployment job.

## Assignment deliverables

- Flaky-test findings and review comments: [docs/TRIAGE.md](./docs/TRIAGE.md)
- Repeat-run instructions and reliability findings: [docs/RELIABILITY.md](./docs/RELIABILITY.md)
- AI-use disclosure: [docs/AI_USAGE.md](./docs/AI_USAGE.md)

With more time, I would add a local API stub for deterministic outage testing and expand browser coverage beyond Chromium after the core suite is stable.

## Official references

- [Playwright projects](https://playwright.dev/docs/test-projects), [authentication](https://playwright.dev/docs/auth), [fixtures](https://playwright.dev/docs/test-fixtures), [API testing](https://playwright.dev/docs/api-testing), and [test tags](https://playwright.dev/docs/test-annotations)
- [Restful Booker public API](https://restful-booker.herokuapp.com/) and [GitHub Actions workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)
