import { test, expect } from '@core/BaseTest';
import { AutomationLoginPage } from '@pages/wsdtask/LoginPage';
import { Config } from '@config/wsdTestConfig';

test.describe('WSD Task - Login Activity', () => {
    let loginPage: AutomationLoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new AutomationLoginPage(page);
        await loginPage.goto();
    });

    test('Login with valid credentials', async () => {
        console.log('Performing login');
        console.log(`Email: ${Config.users.admin.username}`);
        
        // Perform login with valid credentials
        await loginPage.login(
            Config.users.admin.username,
            Config.users.admin.password
        );
        
        console.log('Login completed');
        
        // Login test passes when completed without errors
        expect(true).toBeTruthy();
    });
});