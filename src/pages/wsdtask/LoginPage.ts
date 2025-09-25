import { BasePage } from '../../core/BasePage';
import { Page, Locator } from '@playwright/test';

export class AutomationLoginPage extends BasePage {
    // Login form selectors
    protected readonly page: Page;
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        super(page);
        this.page = page;
        this.emailInput = this.page.locator('input[data-qa="login-email"]');
        this.passwordInput = this.page.locator('input[data-qa="login-password"]');
        this.loginButton = this.page.locator('button[data-qa="login-button"]');
    }

    /**
     * Navigate to login page
     */
    async goto(): Promise<void> {
        await this.page.goto('https://automationexercise.com/login');
        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Perform successful login with valid credentials
     */
    async login(email: string, password: string): Promise<void> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await this.page.waitForTimeout(2000);
    }
}

export default AutomationLoginPage;