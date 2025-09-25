import { BaseComponent } from '@core/BaseComponent';
import { Page } from '@playwright/test';

export class TableComponent extends BaseComponent {
    constructor(page: Page, rootLocator: string) {
        super(page, rootLocator);
    }

    /**
     * Get row count
     */
    async getRowCount(): Promise<number> {
        return await this.count('tbody tr');
    }

    /**
     * Get column count
     */
    async getColumnCount(): Promise<number> {
        return await this.count('thead th');
    }

    /**
     * Get cell text by row and column index (1-based)
     */
    async getCellText(row: number, column: number): Promise<string | null> {
        return await this.getTextContent(`tbody tr:nth-child(${row}) td:nth-child(${column})`);
    }

    /**
     * Get column headers
     */
    async getColumnHeaders(): Promise<(string | null)[]> {
        const headers = await this.page.locator(`${this.rootLocator} thead th`).all();
        return Promise.all(headers.map(header => header.textContent()));
    }

    /**
     * Get row data by index (1-based)
     */
    async getRowData(rowIndex: number): Promise<(string | null)[]> {
        const cells = await this.page.locator(`${this.rootLocator} tbody tr:nth-child(${rowIndex}) td`).all();
        return Promise.all(cells.map(cell => cell.textContent()));
    }

    /**
     * Click cell by row and column index (1-based)
     */
    async clickCell(row: number, column: number) {
        await this.click(`tbody tr:nth-child(${row}) td:nth-child(${column})`);
    }

    /**
     * Sort table by column
     */
    async sortByColumn(columnIndex: number) {
        await this.click(`thead th:nth-child(${columnIndex})`);
    }

    /**
     * Find row index by text in specific column (1-based)
     */
    async findRowByColumnText(columnIndex: number, text: string): Promise<number> {
        const rows = await this.page.locator(`${this.rootLocator} tbody tr`).all();
        for (let i = 0; i < rows.length; i++) {
            const cellText = await this.getCellText(i + 1, columnIndex);
            if (cellText === text) {
                return i + 1;
            }
        }
        return -1;
    }

    /**
     * Check if table is empty
     */
    async isEmpty(): Promise<boolean> {
        const rowCount = await this.getRowCount();
        return rowCount === 0;
    }

    /**
     * Get all table data
     */
    async getAllData(): Promise<(string | null)[][]> {
        const rowCount = await this.getRowCount();
        const data: (string | null)[][] = [];
        
        for (let i = 1; i <= rowCount; i++) {
            data.push(await this.getRowData(i));
        }
        
        return data;
    }
}
