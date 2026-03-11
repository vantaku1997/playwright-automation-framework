# 🎭 Playwright Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![CI/CD](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)

> A professional end-to-end test automation framework built with **Playwright + TypeScript**, following the **Page Object Model (POM)** design pattern, integrated with **CI/CD via GitHub Actions**.

---

## 📁 Project Structure

```
playwright-automation-framework/
├── tests/
│   ├── e2e/                    # End-to-end UI tests
│   │   └── login.spec.ts
│   ├── api/                    # API tests
│   │   └── users.api.spec.ts
│   └── utils/                  # Reusable test utilities
│       └── helpers.ts
├── pages/                      # Page Object Model classes
│   ├── BasePage.ts
│   └── LoginPage.ts
├── fixtures/                   # Test data and fixtures
│   └── testData.ts
├── config/                     # Configuration files
│   └── environments.ts
├── reports/                    # Auto-generated test reports
├── .github/
│   └── workflows/
│       └── playwright.yml      # CI/CD pipeline
├── playwright.config.ts        # Playwright configuration
├── package.json
└── README.md
```

---

## 🚀 Features

- ✅ **Page Object Model (POM)** — Clean, maintainable test architecture
- ✅ **API Testing** — REST API validation with Playwright's `request` context
- ✅ **Cross-browser Testing** — Chromium, Firefox, and WebKit
- ✅ **CI/CD Integration** — Automated test runs via GitHub Actions
- ✅ **HTML Reports** — Beautiful auto-generated test reports
- ✅ **Environment Config** — Multi-environment support (dev, staging, prod)
- ✅ **Reusable Utilities** — Shared helper functions across tests
- ✅ **TypeScript** — Fully typed for better code quality

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| [Playwright](https://playwright.dev/) | Browser automation & API testing |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe test scripting |
| [Node.js](https://nodejs.org/) | Runtime environment |
| [GitHub Actions](https://github.com/features/actions) | CI/CD pipeline |

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js >= 16.x
- npm >= 8.x

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/vantaku1997/playwright-automation-framework.git
cd playwright-automation-framework

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install

# 4. Run all tests
npm test

# 5. Run tests with UI mode
npx playwright test --ui

# 6. View HTML report
npx playwright show-report
```

---

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Run only E2E tests
npx playwright test tests/e2e/

# Run only API tests
npx playwright test tests/api/

# Run tests in headed mode (see browser)
npx playwright test --headed

# Run specific test file
npx playwright test tests/e2e/login.spec.ts

# Run tests on specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox

# Run tests in debug mode
npx playwright test --debug
```

---

## 📊 Test Reports

After running tests, view the HTML report:

```bash
npx playwright show-report
```

Reports are also automatically generated in the `/reports` directory.

---

## 🔄 CI/CD Pipeline

This framework is integrated with **GitHub Actions**. On every push or pull request to `main`:

1. ✅ Tests run automatically on Ubuntu
2. ✅ HTML report is generated
3. ✅ Report is uploaded as a GitHub artifact
4. ✅ Test results are visible in the Actions tab

---

## 📝 Writing New Tests

### E2E Test Example

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('User can login successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('user@example.com', 'password123');
  await expect(page).toHaveURL('/dashboard');
});
```

### API Test Example

```typescript
import { test, expect } from '@playwright/test';

test('GET /users returns 200', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users');
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.data).toBeTruthy();
});
```

---

## 👨‍💻 Author

**Pavan Kumar Vantaku**
Senior QA Automation Engineer

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/pavan-kumar-vantaku-161892194)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=flat&logo=github&logoColor=white)](https://github.com/vantaku1997)

---

## 📄 License

This project is licensed under the MIT License.
