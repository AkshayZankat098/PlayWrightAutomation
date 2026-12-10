# Playwright Automation

Playwright + JavaScript framework testing three apps: Sauce Demo (UI), TodoMVC (UI) and Restful-Booker (API).
## How a test run works

1. **Start:** `npx playwright test` loads `playwright.config.js`, which reads `.env` via dotenv and gets app details (URLs, roles, credentials) from `config/apps.js`.
2. **Projects:** The config defines four projects: `setup`, `saucedemo-ui`, `todomvc-ui` and `restful-booker-api`.
3. **Auth setup first:** `saucedemo-ui` depends on `setup`, so `tests/auth.setup.js` runs first. It logs in once per role through the login page object and saves each session to `.auth/*.json` (storage state).
4. **Tests run:** Each spec imports a custom fixture that creates the page objects. UI tests reuse the saved login, so they skip the login step.
5. **Page objects and assertions:** Page objects hold the locators (role, label, test-id). Specs use web-first `expect` assertions, which auto-wait, so there are no hard waits.
6. **API tests:** A client fixture handles GET, POST, PUT, PATCH and DELETE. Payloads come from `test-data/booking.json` and responses are validated with Zod schemas.
7. **Isolation:** Every test gets a fresh browser context, and the API data fixture creates a booking before the test and deletes it afterwards.
8. **Failure and reporting:** On failure, Playwright saves a trace, screenshot and video under `test-results/` and builds the HTML report in `playwright-report/`.

## Run commands

```bash
npx playwright test                                  # everything
npx playwright test --grep @smoke                    # by tag
npx playwright test --grep @regression               # by tag
APP=todomvc npx playwright test                      # by app
npx playwright test --project=saucedemo-ui           # by project
npx playwright test --project=restful-booker-api     # by project
npx playwright show-report                           # open the HTML report
```

## CI (GitHub Actions)
Workflow: `.github/workflows/<your-file>.yml`

| Trigger | What runs |
| Pull request to `main` | `@smoke` tests only (fast) |
| Push to `main` (after merge) | Full suite (`@smoke` + `@regression`) |
| Nightly at 02:00 UTC | Full suite |

**Setup:** Node 20, npm cache, `npm ci`, Chromium only.
**Artifacts:** The `playwright-report` artifact contains the HTML report (`reports/`) and failure traces and screenshots (`test-results/`). It is kept for 7 days and uploaded even when tests fail.

Successful run : ✅ https://github.com/AkshayZankat098/PlayWrightAutomation.git