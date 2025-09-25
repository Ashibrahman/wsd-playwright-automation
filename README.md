# Playwright Test Automation Framework

A clean, efficient, and maintainable test automation framework built with Playwright and TypeScript, specifically designed for testing **Automation Exercise** (https://automationexercise.com). This framework emphasizes simplicity, readability while maintaining robust testing capabilities.

**Author:** Ashibur Rahman  
**Designation:** SQA Engineer

## 🚀 Features

- **Clean TypeScript Implementation**: Human-readable, maintainable code
- **Simplified Page Object Model**: Essential methods without over-engineering  
- **Manual Locator Strategy**: Reliable, specific selectors for stable test execution
- **Focused Test Coverage**: Contact form validation and cart functionality testing
- **API Testing**: Comprehensive API validation for brands endpoint
- **Fast Execution**: Optimized for speed without sacrificing reliability
- **Cross-browser testing** with Playwright
- **Built-in HTML and Allure reporting**

## 🛠️ Prerequisites & Installation

- Node.js (v16 or higher)
- npm (v8 or higher)
- Visual Studio Code (recommended)

\```bash
# Clone and setup
git clone <repository-url>
cd playwright-automation
npm install
npx playwright install
\```

## 🏗️ Project Structure

```
playwright-automation/
│
├── config/                           # Framework configuration
│   ├── global-setup.ts              # Global test setup
│   ├── playwright.config.ts         # Playwright configuration
│   └── testConfig.ts               # Test constants and settings
│
├── src/
│   ├── core/                        # Core framework components
│   │   ├── BasePage.ts             # Base page class with common methods
│   │   ├── BaseComponent.ts        # Reusable component base class
│   │   └── BaseTest.ts             # Test setup and utilities
│   │
│   ├── pages/
│   │   └── wsdtask/               # WSD task-specific page objects
│   │       ├── ContactUsPage.ts   # Contact form page (74 lines, simplified)
│   │       ├── CartPage.ts        # Shopping cart page (56 lines, essential methods)
│   │       └── ProductsPage.ts    # Products page (49 lines, core functionality)
│   │
│   └── utils/                     # Helper utilities
│       └── APIHelper.ts           # API testing utilities (brands endpoint validation)
│
├── tests/
│   ├── api/                       # API test specifications
│   │   └── brands-api.spec.ts     # Brands API validation and testing
│   └── wsdtest/                   # WSD task test specifications
│       ├── contact-form.spec.ts   # Contact form validation tests (2 essential tests)
│       └── cart-functionality.spec.ts # Cart add/remove tests (clean, focused)
│
├── test-results/                  # Test execution results
├── playwright-report/             # HTML test reports
├── allure-results/               # Allure reporting data
└── logs/                         # Test execution logs
```

### Key Components

#### **Page Objects**
- **ContactUsPage.ts**: Essential contact form interactions (74 lines)
- **CartPage.ts**: Core cart operations (56 lines)  
- **ProductsPage.ts**: Product page interactions (49 lines)

#### **Test Specifications**
- **contact-form.spec.ts**: Contact form validation tests (2 tests)
- **cart-functionality.spec.ts**: Cart add/remove workflow testing (1 test)
- **brands-api.spec.ts**: API testing for brands endpoint (comprehensive validation)

#### **Core Framework**
- **BasePage.ts**: Common page operations and utilities
- **BaseTest.ts**: Shared test setup and configurations

## 🎯 Running Tests

### Contact Form Tests (2 Essential Tests)
\```bash
# Run contact form validation tests
npm test -- tests/wsdtest/contact-form.spec.ts

# Run in headed mode to see browser interactions
npx playwright test tests/wsdtest/contact-form.spec.ts --headed

# Run with UI mode for debugging
npx playwright test tests/wsdtest/contact-form.spec.ts --ui
\```

**Test Coverage:**
- ✅ Empty form validation 
- ✅ Valid form submission with success verification

### Cart Functionality Tests (Clean Workflow)
\```bash  
# Run cart add/remove functionality tests
npm test -- tests/wsdtest/cart-functionality.spec.ts

# Run in headed mode
npx playwright test tests/wsdtest/cart-functionality.spec.ts --headed
\```

**Test Coverage:**
- ✅ Add product to cart
- ✅ Remove product from cart 
- ✅ Cart state verification

### API Tests (Brands Endpoint)
\```bash
# Run API tests
npm test -- tests/api/brands-api.spec.ts

# Run all API tests  
npm test -- tests/api/
\```

**API Test Coverage:**
- ✅ Brands list endpoint validation
- ✅ Response structure verification  
- ✅ Data type validation
- ✅ Performance testing

### All Tests
\```bash
# Run all tests (UI + API)
npm test

# Run all tests in headed mode (see browser)  
npm test -- --headed

# Run with debugging UI
npm test -- --ui
\```

## 📊 Test Results & Reporting

### Execution Results
```
Contact Form Tests: 2/2 passing ✅  
Cart Functionality: 1/1 passing ✅
Total Execution Time: ~20 seconds
```

### Generated Reports
- **HTML Report**: `playwright-report/index.html` - Interactive test results
- **Test Results**: `test-results/` - Screenshots and execution artifacts  
- **Allure Reports**: `allure-results/` - Detailed test analytics

### Viewing Reports
\```bash
# Open Playwright HTML report
npx playwright show-report

# Generate and open Allure report  
npx allure generate allure-results --clean
npx allure open allure-report
\```

## � Design Principles

### Simplified Locator Strategy
- **Single, reliable selectors** instead of complex fallback chains
- Uses `data-qa` attributes when available for stability
- Direct selector approach: `page.locator('input[data-qa="name"]')`

### Clean Method Implementation  
- **Direct, readable implementations** over defensive programming
- Methods do exactly what their names suggest
- Minimal complexity, maximum clarity

### Focused Test Coverage
- **Essential scenarios** covering critical user paths
- Contact Form: Empty validation + Valid submission (2 tests)
- Cart Functionality: Add + Remove workflow (1 test)



## 📊 Test Results

```
Contact Form Tests: 2/2 passing ✅  
Cart Functionality: 1/1 passing ✅
API Tests (Brands): Comprehensive validation ✅
Total Execution Time: ~20 seconds
```

### Reports
- **HTML Report**: `npx playwright show-report`
- **Allure Report**: `npx allure generate allure-results --clean`

## � Available Commands

\```bash
# Run all tests
npm test

# Run in headed mode  
npm test -- --headed

# Run specific tests
npm test -- tests/wsdtest/contact-form.spec.ts
npm test -- tests/api/brands-api.spec.ts

# View reports
npx playwright show-report
\```

## 💡 Best Practices

- **Single Responsibility**: Each page object handles one specific area
- **Direct Selectors**: Use reliable `data-qa` attributes when available
- **Essential Testing**: Focus on critical user paths

## 🚀 Getting Started

1. **Setup**: Clone repository, install dependencies and browsers
2. **Run Tests**: Execute `npm test` to run all tests
3. **View Results**: Check HTML reports for test results
4. **Modify**: Add new test scenarios following established patterns

## 📞 Troubleshooting

- **Compilation Errors**: Run `npx tsc --noEmit` to check TypeScript issues
- **Test Failures**: Use `--headed` mode to see browser interactions
- **Selector Issues**: Verify elements exist on the page with browser dev tools

---

**Built with ❤️ for clean, maintainable test automation**
