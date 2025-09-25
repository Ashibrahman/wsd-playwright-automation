import { Page } from '@playwright/test';
import { Logger } from '@utils/Logger';

export class BasePage {
    protected page: Page;
    protected logger: Logger;

    constructor(page: Page) {
        this.page = page;
        this.logger = new Logger();
    }

    /**
     * Navigate to a specific URL
     */
    async goto(url: string) {
        this.logger.info(`Navigating to: ${url}`);
        await this.page.goto(url);
    }

    /**
     * Wait for element to be visible
     */
    async waitForElement(selector: string, timeout?: number) {
        this.logger.debug(`Waiting for element: ${selector}`);
        await this.page.locator(selector).waitFor({ state: 'visible', timeout });
    }

    /**
     * Click on an element
     */
    async click(selector: string) {
        this.logger.debug(`Clicking element: ${selector}`);
        await this.page.locator(selector).click();
    }

    /**
     * Fill input field
     */
    async fill(selector: string, value: string) {
        this.logger.debug(`Filling ${selector} with value: ${value}`);
        await this.page.locator(selector).fill(value);
    }

    /**
     * Get element text content
     */
    async getTextContent(selector: string): Promise<string | null> {
        this.logger.debug(`Getting text content from: ${selector}`);
        return await this.page.locator(selector).textContent();
    }

    /**
     * Wait for network requests to finish
     */
    async waitForLoadState() {
        this.logger.debug('Waiting for network requests to complete');
        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Take screenshot
     */
    async screenshot(name: string) {
        this.logger.debug(`Taking screenshot: ${name}`);
        await this.page.screenshot({ path: `./screenshots/${name}.png` });
    }

    /**
     * Check if element exists
     */
    async isExisting(selector: string): Promise<boolean> {
        this.logger.debug(`Checking if element exists: ${selector}`);
        const count = await this.page.locator(selector).count();
        return count > 0;
    }

    /**
     * Get element attribute
     */
    async getAttribute(selector: string, attributeName: string): Promise<string | null> {
        this.logger.debug(`Getting attribute ${attributeName} from: ${selector}`);
        return await this.page.locator(selector).getAttribute(attributeName);
    }
}
