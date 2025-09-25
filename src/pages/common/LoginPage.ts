import { BasePage } from '@core/BasePage';
import { Page } from '@playwright/test';

export class LoginPage extends BasePage {
    // Selectors
    private readonly emailInput = '[data-testid="email-input"]';
    private readonly passwordInput = '[data-testid="password-input"]';
    private readonly loginButton = '[data-testid="login-button"]';
    private readonly errorMessage = '[data-testid="error-message"]';

    constructor(page: Page) {
        super(page);
    }

    /**
     * Navigate to login page
     */
    async goto() {
        await super.goto('/login');
    }

    /**
     * Login with email and password
     */
    async login(email: string, password: string) {
        await this.fill(this.emailInput, email);
        await this.fill(this.passwordInput, password);
        await this.click(this.loginButton);
        await this.waitForLoadState();
    }

    /**
     * Get error message text
     */
    async getErrorMessage(): Promise<string | null> {
        return await this.getTextContent(this.errorMessage);
    }

    /**
     * Check if error message is displayed
     */
    async isErrorDisplayed(): Promise<boolean> {
        return await this.isExisting(this.errorMessage);
    }
}
