import { test, expect } from '@core/BaseTest';

test.describe('Cart Functionality', () => {
    test('Add product to cart and remove it', async ({ page }) => {
        // Navigate to products page
        await page.goto('https://automationexercise.com/products');
        
        // Add first product to cart
        const firstProduct = page.locator('.single-products').first();
        await firstProduct.hover();
        await firstProduct.locator('.btn.add-to-cart').first().click();
        
        // Continue shopping
        await page.locator('button:has-text("Continue Shopping")').click();
        
        // Go to cart
        await page.locator('a[href="/view_cart"]').first().click();
        
        // Verify cart page is displayed
        expect(page.url()).toContain('/view_cart');
        
        // Remove product from cart
        await page.locator('a.cart_quantity_delete').first().click();
        
        // Verify product is removed
        await page.waitForLoadState('domcontentloaded');
        const emptyMessage = page.locator('text=Cart is empty');
        await expect(emptyMessage).toBeVisible();
    });
});