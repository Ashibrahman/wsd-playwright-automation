import { BasePage } from '@core/BasePage';
import { Page, Locator } from '@playwright/test';

export class ContactUsPage extends BasePage {
    private readonly nameInput: Locator;
    private readonly emailInput: Locator;
    private readonly subjectInput: Locator;
    private readonly messageTextarea: Locator;
    private readonly submitButton: Locator;
    private readonly successMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.nameInput = page.locator('input[data-qa="name"]');
        this.emailInput = page.locator('input[data-qa="email"]');
        this.subjectInput = page.locator('input[data-qa="subject"]');
        this.messageTextarea = page.locator('textarea[data-qa="message"]');
        this.submitButton = page.locator('input[name="submit"]');
        this.successMessage = page.locator('.status.alert.alert-success');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://automationexercise.com/contact_us');
        await this.nameInput.waitFor({ state: 'visible' });
    }

    async fillContactForm(formData: {
        name?: string;
        email?: string;
        subject?: string;
        message?: string;
    }): Promise<void> {
        if (formData.name !== undefined) {
            await this.nameInput.fill(formData.name);
        }
        if (formData.email !== undefined) {
            await this.emailInput.fill(formData.email);
        }
        if (formData.subject !== undefined) {
            await this.subjectInput.fill(formData.subject);
        }
        if (formData.message !== undefined) {
            await this.messageTextarea.fill(formData.message);
        }
    }

    async submitForm(): Promise<void> {
        await this.submitButton.click();
    }

    async hasValidationErrors(): Promise<boolean> {
        const invalidFields = await this.page.locator('input:invalid, textarea:invalid').count();
        return invalidFields > 0;
    }

    async hasSuccessMessage(): Promise<boolean> {
        return await this.successMessage.isVisible({ timeout: 5000 });
    }

    async getSuccessMessage(): Promise<string> {
        return await this.successMessage.textContent() || '';
    }

    async clearForm(): Promise<void> {
        await this.nameInput.clear();
        await this.emailInput.clear();
        await this.subjectInput.clear();
        await this.messageTextarea.clear();
    }

    async isFormLoaded(): Promise<boolean> {
        return await this.nameInput.isVisible();
    }
}