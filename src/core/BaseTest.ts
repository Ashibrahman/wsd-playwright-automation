import { test as base } from '@playwright/test';
import { BasePage } from '@core/BasePage';

// Declare the types of your fixtures
type TestFixtures = {
    basePage: BasePage;
};

// Extend base test with custom fixtures
export const test = base.extend<TestFixtures>({
    basePage: async ({ page }, use) => {
        const basePage = new BasePage(page);
        await use(basePage);
    },
});

// Export expect from the base
export { expect } from '@playwright/test';
