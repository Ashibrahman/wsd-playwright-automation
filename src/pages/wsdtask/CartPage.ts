import { BasePage } from '@core/BasePage';
import { Page, Locator } from '@playwright/test';

export class CartPage extends BasePage {
    private readonly cartIcon: Locator;
    private readonly cartItems: Locator;
    private readonly deleteButtons: Locator;
    private readonly emptyCartMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.cartIcon = page.locator('a[href="/view_cart"], a:has-text("Cart")').first();
        this.cartItems = page.locator('#cart_info_table tbody tr');
        this.deleteButtons = page.locator('a.cart_quantity_delete');
        this.emptyCartMessage = page.locator('text=Cart is empty');
    }

    /**
     * Navigate to cart page
     */
    async goToCart(): Promise<void> {
        await this.cartIcon.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Check if cart page is displayed
     */
    async isCartPageDisplayed(): Promise<boolean> {
        return this.page.url().includes('/view_cart');
    }

    /**
     * Get count of items in cart
     */
    async getCartItemsCount(): Promise<number> {
        return await this.cartItems.count();
    }

    /**
     * Check if cart is empty
     */
    async isCartEmpty(): Promise<boolean> {
        return await this.emptyCartMessage.isVisible({ timeout: 2000 });
    }

    /**
     * Remove product from cart
     */
    async removeProductFromCart(productIndex: number = 0): Promise<void> {
        const deleteButton = this.deleteButtons.nth(productIndex);
        await deleteButton.click({ force: true });
        await this.page.waitForLoadState('domcontentloaded');
    }

}