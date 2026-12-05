# Framework execution overview

## Architecture

The repository uses Playwright Test with JavaScript for three applications:

- **Sauce Demo**: browser UI tests with standard, locked-out, problem, and performance-glitch roles.
- **TodoMVC**: browser UI tests with an app-specific page object.
- **Restful Booker**: API tests using a reusable client and isolated booking test data.

App-specific page objects and tests remain in their own folders. Shared app metadata, fixtures, environment validation, API schemas, reporting, and runner configuration are reused to avoid duplicating framework code.

## Folder responsibilities

- `config/apps.js`: app base URLs, roles, tags, and environment-based Sauce Demo credentials.
- `pages/Saucedemo_POMs/`: Sauce Demo login, inventory, cart, and checkout interactions.
- `pages/TodoMVC_POMs/`: TodoMVC actions and selectors.
- `tests/fixtures/`: worker-scoped Sauce Demo authentication and per-test API client/data setup.
- `tests/*_Tests/`: app-specific test scenarios.
- `tests/triage/`: corrected and isolated version of the supplied flaky cart/checkout test.
- `test-data/`: non-secret API request data.
- `utils/`: Zod response schemas and the API client.
- `playwright.config.js`: test discovery, app selection, UI/API projects, retries, timeouts, and reporting.
- `docs/`: flaky-test review, reliability evidence, and AI-use disclosure.

## Execution flow

1. Playwright loads `playwright.config.js`, which loads `.env` through `dotenv`.
2. The config validates `APP` and builds one project for the selected app, or a project for each app when `APP=all`.
3. The selected project's tests import its page objects and fixtures. UI tests get an isolated browser context; API tests use the Playwright `request` fixture.
4. Sauce Demo's worker fixture authenticates once for each role and worker, saves state under `test-results`, and supplies the state to each new test context.
5. API tests authenticate through the reusable client. The booking-data fixture creates a fresh record and deletes it during teardown.
6. Assertions verify observable behavior and API responses. Zod validates API response structures at runtime.
7. Playwright writes the HTML report and retains traces, screenshots, and videos for failed tests.

## Design patterns

- **Page Object Model**: each page object contains locators and actions; tests describe scenarios and assertions.
- **Fixture-based dependency injection**: Playwright creates the browser page, authenticated role state, API client, and per-test booking data.
- **Project-based selection**: UI and API suites have separate projects; `APP` chooses which app project is loaded.
- **Runtime schema validation**: Zod validates API response data without a compile step.
- **Environment-based configuration**: app URLs and credentials can be overridden outside source code, while public demo defaults keep local setup simple.

## Configuration and commands

JavaScript files use ES modules. `.env.example` lists public demo URLs and demo account defaults; private environment values should be supplied through `.env` locally or GitHub variables/secrets in CI. ESLint and Prettier are available through npm scripts.

Examples:

```bash
APP=todomvc npx playwright test .
npx playwright test --project=restful-booker-api
npx playwright test --grep @smoke
npm run lint
npm run format:check
```

Pull requests run smoke tests; pushes, nightly runs, and manual dispatch run the complete suite. CI caches npm packages and uploads reports and failure artifacts.
