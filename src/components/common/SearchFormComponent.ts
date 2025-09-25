import { FormComponent } from './FormComponent';
import { Page } from '@playwright/test';

export class SearchFormComponent extends FormComponent {
    private readonly searchInput = '[data-testid="search-input"]';
    private readonly filterDropdown = '[data-testid="filter-dropdown"]';
    private readonly dateRangeStart = '[data-testid="date-range-start"]';
    private readonly dateRangeEnd = '[data-testid="date-range-end"]';
    private readonly searchButton = '[data-testid="search-button"]';
    private readonly clearButton = '[data-testid="clear-button"]';

    constructor(page: Page, rootLocator: string) {
        super(page, rootLocator);
    }

    /**
     * Set search term
     */
    async setSearchTerm(term: string) {
        await this.fill(this.searchInput, term);
    }

    /**
     * Set filter
     */
    async setFilter(filterValue: string) {
        await this.page.locator(this.filterDropdown).selectOption(filterValue);
    }

    /**
     * Set date range
     */
    async setDateRange(startDate: string, endDate: string) {
        await this.fill(this.dateRangeStart, startDate);
        await this.fill(this.dateRangeEnd, endDate);
    }

    /**
     * Perform search
     */
    async search(params?: {
        searchTerm?: string;
        filter?: string;
        startDate?: string;
        endDate?: string;
    }) {
        if (params?.searchTerm) {
            await this.setSearchTerm(params.searchTerm);
        }
        if (params?.filter) {
            await this.setFilter(params.filter);
        }
        if (params?.startDate && params?.endDate) {
            await this.setDateRange(params.startDate, params.endDate);
        }
        await this.click(this.searchButton);
    }

    /**
     * Clear search form
     */
    async clear() {
        await this.click(this.clearButton);
    }

    /**
     * Get current search parameters
     */
    async getCurrentSearchParams(): Promise<{
        searchTerm: string;
        filter: string;
        startDate: string;
        endDate: string;
    }> {
        return {
            searchTerm: await this.page.locator(this.searchInput).inputValue(),
            filter: await this.page.locator(this.filterDropdown).inputValue(),
            startDate: await this.page.locator(this.dateRangeStart).inputValue(),
            endDate: await this.page.locator(this.dateRangeEnd).inputValue()
        };
    }
}
