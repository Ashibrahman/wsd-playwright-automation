import { BaseComponent } from '@core/BaseComponent';
import { Page } from '@playwright/test';

export class PaginationComponent extends BaseComponent {
    constructor(page: Page, rootLocator: string) {
        super(page, rootLocator);
    }

    /**
     * Go to specific page number
     */
    async goToPage(pageNumber: number) {
        await this.click(`a:text("${pageNumber}"), [aria-label="Page ${pageNumber}"]`);
    }

    /**
     * Go to next page
     */
    async goToNextPage() {
        await this.click('[aria-label="Next page"], .pagination-next');
    }

    /**
     * Go to previous page
     */
    async goToPreviousPage() {
        await this.click('[aria-label="Previous page"], .pagination-previous');
    }

    /**
     * Get current page number
     */
    async getCurrentPage(): Promise<number> {
        const activePageText = await this.getTextContent('.active, [aria-current="page"]');
        return activePageText ? parseInt(activePageText, 10) : 1;
    }

    /**
     * Get total number of pages
     */
    async getTotalPages(): Promise<number> {
        const pages = await this.page.locator(`${this.rootLocator} a:not([aria-label="Next page"]):not([aria-label="Previous page"])`).all();
        return pages.length;
    }

    /**
     * Check if next page is available
     */
    async hasNextPage(): Promise<boolean> {
        const nextButton = this.page.locator(`${this.rootLocator} [aria-label="Next page"], ${this.rootLocator} .pagination-next`);
        return await nextButton.isEnabled();
    }

    /**
     * Check if previous page is available
     */
    async hasPreviousPage(): Promise<boolean> {
        const prevButton = this.page.locator(`${this.rootLocator} [aria-label="Previous page"], ${this.rootLocator} .pagination-previous`);
        return await prevButton.isEnabled();
    }

    /**
     * Get page size (items per page)
     */
    async getPageSize(): Promise<string> {
        const select = this.page.locator(`${this.rootLocator} select.page-size`);
        return await select.inputValue();
    }

    /**
     * Set page size (items per page)
     */
    async setPageSize(size: string) {
        await this.page.locator(`${this.rootLocator} select.page-size`).selectOption(size);
    }
}
