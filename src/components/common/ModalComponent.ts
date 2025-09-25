import { BaseComponent } from '@core/BaseComponent';
import { Page } from '@playwright/test';

export class ModalComponent extends BaseComponent {
    constructor(page: Page, rootLocator: string) {
        super(page, rootLocator);
    }

    /**
     * Wait for modal to open
     */
    async waitForOpen(timeout?: number) {
        await this.waitForVisible(timeout);
    }

    /**
     * Wait for modal to close
     */
    async waitForClose(timeout?: number) {
        await this.page.locator(this.rootLocator).waitFor({ state: 'hidden', timeout });
    }

    /**
     * Get modal title
     */
    async getTitle(): Promise<string | null> {
        return await this.getTextContent('[role="dialog"] h1, [role="dialog"] h2, [role="dialog"] h3, .modal-title');
    }

    /**
     * Get modal content
     */
    async getContent(): Promise<string | null> {
        return await this.getTextContent('[role="dialog"] .modal-body, [role="dialog"] .content');
    }

    /**
     * Click close button
     */
    async close() {
        await this.click('[role="dialog"] .close, [role="dialog"] .modal-close');
        await this.waitForClose();
    }

    /**
     * Click primary action button (e.g., Save, Submit)
     */
    async clickPrimaryAction() {
        await this.click('[role="dialog"] .primary-action, [role="dialog"] .modal-primary');
    }

    /**
     * Click secondary action button (e.g., Cancel)
     */
    async clickSecondaryAction() {
        await this.click('[role="dialog"] .secondary-action, [role="dialog"] .modal-secondary');
    }

    /**
     * Check if modal is visible
     */
    async isOpen(): Promise<boolean> {
        return await this.isVisible();
    }

    /**
     * Fill form field in modal
     */
    async fillField(selector: string, value: string) {
        await this.fill(`[role="dialog"] ${selector}`, value);
    }

    /**
     * Get form field value in modal
     */
    async getFieldValue(selector: string): Promise<string> {
        const field = await this.page.locator(`${this.rootLocator} ${selector}`);
        return await field.inputValue();
    }
}
