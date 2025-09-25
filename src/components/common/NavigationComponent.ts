import { BaseComponent } from '@core/BaseComponent';
import { Page } from '@playwright/test';

export class NavigationComponent extends BaseComponent {
    constructor(page: Page, rootLocator: string) {
        super(page, rootLocator);
    }

    /**
     * Click menu item by text
     */
    async clickMenuItem(text: string) {
        await this.page.locator(`${this.rootLocator} a:text("${text}"), ${this.rootLocator} button:text("${text}")`).click();
    }

    /**
     * Get active menu item text
     */
    async getActiveMenuItem(): Promise<string | null> {
        return await this.getTextContent('.active, [aria-current="page"]');
    }

    /**
     * Check if menu item exists
     */
    async hasMenuItem(text: string): Promise<boolean> {
        const count = await this.page.locator(`${this.rootLocator} :text("${text}")`).count();
        return count > 0;
    }

    /**
     * Get all menu items
     */
    async getMenuItems(): Promise<(string | null)[]> {
        const items = await this.page.locator(`${this.rootLocator} a, ${this.rootLocator} button`).all();
        return Promise.all(items.map(item => item.textContent()));
    }

    /**
     * Hover over menu item
     */
    async hoverMenuItem(text: string) {
        await this.page.locator(`${this.rootLocator} :text("${text}")`).hover();
    }

    /**
     * Get submenu items for a menu item
     */
    async getSubmenuItems(parentText: string): Promise<(string | null)[]> {
        await this.hoverMenuItem(parentText);
        const submenuItems = await this.page.locator(`${this.rootLocator} :text("${parentText}") ~ ul a, ${this.rootLocator} :text("${parentText}") ~ ul button`).all();
        return Promise.all(submenuItems.map(item => item.textContent()));
    }
}
