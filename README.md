# Engati QA Automation Assignment

## Tech Stack

* Playwright
* JavaScript
* Node.js

---

## Setup Instructions

### Install dependencies

```bash
npm install
```

### Install Playwright browsers

```bash
npx playwright install
```

---

## Running Tests

### Run all tests

```bash
npx playwright test --project=chromium
```

### Run tests in headed mode

```bash
npx playwright test --project=chromium --headed
```

### Run a specific test file

```bash
npx playwright test tests/createCampaign.spec.js --project=chromium
```

### Generate and view HTML report

```bash
npx playwright show-report
```

---

## Project Structure

```text
pages/
│
└── CampaignPage.js

playwright-report/
|
└── index.html

tests/
│
├── apiValidation.spec.js
├── createCampaign.spec.js
├── filterCampaign.spec.js
├── launchCampaign.spec.js
└── validation.spec.js

defects.md
README.md
playwright.config.js
package.json
package-lock.json
```

---

## Execution Report

An HTML execution report generated after successful test execution is included in the `playwright-report` folder.

---

## Test Scenarios Covered

1. Create Campaign Successfully
2. Campaign Name Validation
3. Launch Button Verification
4. Channel Filter Verification
5. Estimate Reach API Validation

---

## Assumptions

* Tests are executed on the Chromium browser.
* Test data is reset before execution whenever required.
* Stable internet connectivity is available during test execution.
* The application is accessible at:

  https://campaign-management-rose.vercel.app/

---

## Defects Identified

Please refer to `defects.md` for the list of identified defects and observations.

---

## Author

**Ruthran U**
