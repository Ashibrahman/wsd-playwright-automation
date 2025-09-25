import { BaseComponent } from '@core/BaseComponent';
import { Page } from '@playwright/test';

export interface FormField {
    label: string;
    value: string;
    type?: 'text' | 'select' | 'checkbox' | 'radio' | 'textarea';
}

export class FormComponent extends BaseComponent {
    private formData: Map<string, string>;

    constructor(page: Page, rootLocator: string) {
        super(page, rootLocator);
        this.formData = new Map();
    }

    /**
     * Fill multiple form fields at once
     */
    async fillForm(fields: FormField[]) {
        for (const field of fields) {
            switch (field.type) {
                case 'select':
                    await this.selectOptionByLabel(field.label, field.value);
                    break;
                case 'checkbox':
                    await this.setCheckboxByLabel(field.label, field.value === 'true');
                    break;
                case 'radio':
                    await this.selectRadioOption(field.label, field.value);
                    break;
                default:
                    await this.fillFieldByLabel(field.label, field.value);
            }
            this.formData.set(field.label, field.value);
        }
    }

    /**
     * Fill form field by label
     */
    async fillFieldByLabel(label: string, value: string) {
        const field = await this.page.locator(`${this.rootLocator} label:text("${label}") ~ input, ${this.rootLocator} label:text("${label}") ~ textarea`);
        await field.fill(value);
    }

    /**
     * Get form field value by label
     */
    async getFieldValueByLabel(label: string): Promise<string> {
        const field = await this.page.locator(`${this.rootLocator} label:text("${label}") ~ input, ${this.rootLocator} label:text("${label}") ~ textarea`);
        return await field.inputValue();
    }

    /**
     * Select option from dropdown by label
     */
    async selectOptionByLabel(label: string, option: string) {
        const select = await this.page.locator(`${this.rootLocator} label:text("${label}") ~ select`);
        await select.selectOption({ label: option });
    }

    /**
     * Check/uncheck checkbox by label
     */
    async setCheckboxByLabel(label: string, checked: boolean) {
        const checkbox = await this.page.locator(`${this.rootLocator} label:text("${label}") input[type="checkbox"]`);
        if ((await checkbox.isChecked()) !== checked) {
            await checkbox.click();
        }
    }

    /**
     * Get form validation message
     */
    async getValidationMessage(fieldSelector: string): Promise<string> {
        const field = await this.page.locator(`${this.rootLocator} ${fieldSelector}`);
        return field.evaluate((el: HTMLInputElement) => el.validationMessage);
    }

    /**
     * Submit form
     */
    async submit() {
        await this.page.locator(`${this.rootLocator} button[type="submit"]`).click();
    }

    /**
     * Reset form
     */
    async reset() {
        await this.page.locator(`${this.rootLocator} button[type="reset"]`).click();
    }

    /**
     * Check if form is valid
     */
    async isValid(): Promise<boolean> {
        return await this.page.locator(this.rootLocator).evaluate((form: HTMLFormElement) => form.checkValidity());
    }

    /**
     * Select radio option
     */
    async selectRadioOption(name: string, value: string) {
        await this.page.locator(`${this.rootLocator} input[type="radio"][name="${name}"][value="${value}"]`).click();
    }

    /**
     * Get all form data as key-value pairs
     */
    async getAllFormData(): Promise<Record<string, string>> {
        return Object.fromEntries(this.formData);
    }

    /**
     * Clear all form fields
     */
    async clearAllFields() {
        const inputs = await this.page.locator(`${this.rootLocator} input:not([type="submit"]):not([type="button"]):not([type="reset"]), ${this.rootLocator} textarea`).all();
        for (const input of inputs) {
            await input.clear();
        }
        this.formData.clear();
    }

    /**
     * Get field error message
     */
    async getFieldError(label: string): Promise<string | null> {
        const field = await this.page.locator(`${this.rootLocator} label:text("${label}") ~ input, ${this.rootLocator} label:text("${label}") ~ textarea`);
        const errorId = await field.getAttribute('aria-errormessage');
        if (errorId) {
            return await this.getTextContent(`#${errorId}`);
        }
        return null;
    }

    /**
     * Check if field is required
     */
    async isFieldRequired(label: string): Promise<boolean> {
        const field = await this.page.locator(`${this.rootLocator} label:text("${label}") ~ input, ${this.rootLocator} label:text("${label}") ~ textarea`);
        return (await field.getAttribute('required')) !== null;
    }

    /**
     * Get all form errors
     */
    async getAllErrors(): Promise<Record<string, string>> {
        const errors: Record<string, string> = {};
        const fields = await this.page.locator(`${this.rootLocator} [aria-errormessage]`).all();
        
        for (const field of fields) {
            const label = await field.getAttribute('aria-label') || '';
            const errorId = await field.getAttribute('aria-errormessage');
            if (errorId) {
                const errorMessage = await this.getTextContent(`#${errorId}`);
                if (errorMessage) {
                    errors[label] = errorMessage;
                }
            }
        }
        
        return errors;
    }

    /**
     * Wait for form submission to complete
     */
    async waitForSubmission(): Promise<void> {
        // Wait for any loading indicators to disappear
        await this.page.locator(`${this.rootLocator} [aria-busy="true"]`).waitFor({ state: 'hidden' });
    }
}
