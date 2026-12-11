![Playwright Tests](https://github.com/Aloman28/Playwright_Typescript/actions/workflows/playwright.yml/badge.svg)

# Playwright + TypeScript: SauceDemo Login Tests

Automated UI tests for [SauceDemo (Swag Labs)](https://www.saucedemo.com/), the practice web app from Sauce Labs. The tests use Playwright with TypeScript and the Page Object Model (POM).

## Tech stack

| Area | Tool |
|---|---|
| Test framework | [Playwright Test](https://playwright.dev/) 1.65 |
| Language | TypeScript |
| Runtime | Node.js (LTS) |
| Browsers | Chromium, Firefox, WebKit |
| Design pattern | Page Object Model (POM) with a separate test data file |
| Locators | `data-test` attributes, used through `getByTestId()` |
| CI | GitHub Actions ([.github/workflows/playwright.yml](.github/workflows/playwright.yml)) |
| AI assistant | [Claude Code](https://claude.com/claude-code) (see [How this project was built](#how-this-project-was-built)) |

## Project structure

```
Playwright_Typescript/
├── .github/workflows/playwright.yml   # Runs the tests on every push and pull request
├── tests/
│   ├── login.spec.ts                  # Login test scenarios
│   ├── pages/
│   │   ├── LoginPage.ts               # Page object: login page
│   │   └── InventoryPage.ts           # Page object: Products (inventory) page
│   └── test-data/
│       └── users.ts                   # Users, URLs and expected text
├── playwright.config.ts               # Base URL, browsers, test ID attribute
└── package.json
```

## Test scenarios

Every scenario runs in Chromium, Firefox and WebKit.

### standard_user

| # | Scenario | Expected result |
|---|---|---|
| 1 | Log in with valid credentials | The user lands on `/inventory.html`. The page title is "Products", the product list and cart link are visible, and no error is shown. |

### locked_out_user

| # | Scenario | Expected result |
|---|---|---|
| 2 | Log in with a locked-out account | The error *"Epic sadface: Sorry, this user has been locked out."* is shown. The user stays on the login page and the product list is not displayed. |
| 3 | Dismiss the locked-out error | Clicking the error's close button (X) hides the error message. |

### problem_user

| # | Scenario | Expected result |
|---|---|---|
| 4 | Log in with valid credentials | The user lands on `/inventory.html` with the "Products" page and product list visible. |
| 5 | Each product shows its own image | Every product image is different. **Known defect:** `problem_user` sees the same image for all products. |

**About scenario 5:** this test is marked with `test.fail()` because the defect is built into SauceDemo on purpose. The run stays green while the defect exists. If the defect is ever fixed, Playwright reports the test as failing ("expected to fail, but passed"). That tells you to remove the `test.fail()` marker.

## Test design

- **Page Object Model.** Locators and page actions live in `tests/pages/`, so the tests read as user steps.
- **Test data file.** Usernames, passwords, URLs and expected text live in `tests/test-data/users.ts`. Nothing is hard-coded in the tests.
- **Stable locators.** SauceDemo marks its elements with `data-test` attributes. `playwright.config.ts` sets `testIdAttribute: 'data-test'`, so `getByTestId('username')` finds them. No CSS or XPath selectors are used.
- **No hard waits.** The tests never use `waitForTimeout()`. Playwright's actions wait until elements are ready, and its assertions retry until they pass or time out.
- **Readable reports.** Each test is split into `test.step()` blocks, which show up as named steps in the HTML report.

**About the password:** `secret_sauce` is SauceDemo's public demo password, so it's safe to commit. For a real application, keep credentials in environment variables or a `.env` file instead.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version)
- Git

### Install

```bash
git clone https://github.com/Aloman28/Playwright_Typescript.git
cd Playwright_Typescript
npm install
npx playwright install
```

## Running the tests

| What | Command |
|---|---|
| Run all tests in all browsers | `npx playwright test` |
| Run only the login tests | `npx playwright test tests/login.spec.ts` |
| Run in Chromium only | `npx playwright test --project=chromium` |
| Watch the tests in a visible browser | `npx playwright test --project=chromium --headed` |
| Run one user's scenarios | `npx playwright test --grep "locked_out_user"` |
| Show each result line by line in the terminal | `npx playwright test --reporter=list` |
| Open UI mode (step through each action) | `npx playwright test --ui` |
| Open the HTML report after a run | `npx playwright show-report` |

On GitHub, the tests also run automatically on every push and pull request to `main`. You can download the HTML report from the workflow run's **Artifacts** section.

## How this project was built

I'm a QA engineer with a background in manual and API testing, and I'm learning test automation. I built this project with **[Claude Code](https://claude.com/claude-code)**, Anthropic's AI coding assistant, as my pair programmer.

To get consistent, high-quality output, I use my own **QA prompt template**. It gives Claude a role, the context and the expected output format:

```
You are a QA Engineer with [EXPERIENCE] in [MANUAL / AUTOMATION / API] testing.

I am working on [FEATURE / TASK].

Here is the relevant context:
- Application type: [WEB / MOBILE / API]
- Target app: [APP NAME AND URL]
- Key requirements: [LIST OF REQUIREMENTS]

I need you to [TASK: generate test scripts / test cases / a test plan / edge cases].
- Tools: [e.g., Playwright]
- Language: [e.g., TypeScript]
- Standards: [e.g., POM, test data file, clear naming, meaningful assertions, data-test locators]

Run it and make sure it passes. Stop there: I will review it and push it to the repo myself.
```

My workflow:

1. Fill in the prompt template with the requirements (for example, *"User successfully logs in using standard_user"*).
2. Claude Code writes the page objects, test data and tests, then runs them in all three browsers.
3. I review the code, ask follow-up questions (for example, *"Did you avoid hard waits?"*), and request changes.
4. I run the tests myself and push to GitHub.
