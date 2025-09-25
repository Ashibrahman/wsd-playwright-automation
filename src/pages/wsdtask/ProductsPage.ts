import { BasePage } from '@core/BasePage';
import { Page, Locator } from '@playwright/test';

export class ProductsPage extends BasePage {
    private readonly productCards: Locator;
    private readonly continueShoppingButton: Locator;

    constructor(page: Page) {
        super(page);
        
        this.productCards = page.locator('.single-products');
        this.continueShoppingButton = page.locator('button:has-text("Continue Shopping")');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://automationexercise.com/products');
        await this.productCards.first().waitFor({ state: 'visible' });
    }

    async getProductsCount(): Promise<number> {
        return await this.productCards.count();
    }

    async addProductToCart(productIndex: number = 0): Promise<string> {
        const productCard = this.productCards.nth(productIndex);
        const productName = await productCard.locator('p').textContent() || `Product ${productIndex + 1}`;
        
        await productCard.hover();
        await productCard.locator('a:has-text("Add to cart")').click();
        
        return productName;
    }

    async addMultipleProductsToCart(count: number = 2): Promise<string[]> {
        const addedProducts: string[] = [];
        
        for (let i = 0; i < count; i++) {
            const productName = await this.addProductToCart(i);
            addedProducts.push(productName);
            
            if (i < count - 1) {
                await this.continueShoppingButton.click();
            }
        }
        
        return addedProducts;
    }

}