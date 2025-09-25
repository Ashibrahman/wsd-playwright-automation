import { Page } from '@playwright/test';
import { BasePage } from '@core/BasePage';

export abstract class BaseComponent {
    protected page: Page;
    protected basePage: BasePage;
    protected rootLocator: string;

    constructor(page: Page, rootLocator: string) {
        this.page = page;
        this.basePage = new BasePage(page);
        this.rootLocator = rootLocator;
    }

    /**
     * Wait for the component to be visible
     */
    async waitForVisible(timeout?: number) {
        await this.page.locator(this.rootLocator).waitFor({ state: 'visible', timeout });
    }

    /**
     * Check if the component is visible
     */
    async isVisible(): Promise<boolean> {
        return await this.page.locator(this.rootLocator).isVisible();
    }

    /**
     * Get text content from an element within the component
     */
    protected async getTextContent(selector: string): Promise<string | null> {
        return await this.page.locator(`${this.rootLocator} ${selector}`).textContent();
    }

    /**
     * Click an element within the component
     */
    protected async click(selector: string) {
        await this.page.locator(`${this.rootLocator} ${selector}`).click();
    }

    /**
     * Fill a form field within the component
     */
    protected async fill(selector: string, value: string) {
        await this.page.locator(`${this.rootLocator} ${selector}`).fill(value);
    }

    /**
     * Get count of elements matching a selector within the component
     */
    protected async count(selector: string): Promise<number> {
        return await this.page.locator(`${this.rootLocator} ${selector}`).count();
    }
}
