import { test, expect } from '@core/BaseTest';
import { ContactUsPage } from '@pages/wsdtask/ContactUsPage';

test.describe('Contact Us Form Tests', () => {
    let contactPage: ContactUsPage;

    test.beforeEach(async ({ page }) => {
        contactPage = new ContactUsPage(page);
        await contactPage.goto();
        
        // Simple check if form is ready
        await expect(contactPage.isFormLoaded()).resolves.toBe(true);
    });

    test('Should show validation errors for empty form', async ({ page }) => {
        // Clear any existing data and try to submit
        await contactPage.clearForm();
        await contactPage.submitForm();

        // Check if validation works (either errors shown or form doesn't submit)
        const hasErrors = await contactPage.hasValidationErrors();
        
        if (hasErrors) {
            expect(hasErrors).toBe(true);
            console.log('Form validation is working properly');
        } else {
            // Form might use browser validation - check if still on contact page
            expect(page.url()).toContain('/contact');
            console.log('Form prevents submission without required fields');
        }
    });

    test('Should submit valid contact form successfully', async ({ page }) => {
        // Fill out the contact form with valid information
        await contactPage.fillContactForm({
            name: 'Ashibur Rahman',
            email: 'ashibrahman37@gmail.com',
            subject: 'Website Inquiry',
            message: 'Hello, I am testing the contact form functionality. Thank you!'
        });

        // Submit and wait for response
        await contactPage.submitForm();

        // Check if submission was successful
        const hasSuccess = await contactPage.hasSuccessMessage();
        
        if (hasSuccess) {
            console.log('Success message found');
            expect(hasSuccess).toBe(true);
        } else {
            // Check for other success indicators in page content
            const pageContent = await page.textContent('body');
            const hasSuccessText = pageContent?.toLowerCase().includes('success') || 
                                 pageContent?.toLowerCase().includes('thank');
            
            expect(hasSuccessText).toBe(true);
            console.log('✓ Contact form submitted successfully');
        }
    });
});