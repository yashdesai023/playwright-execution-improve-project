import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../utils/Logger';

export class InventoryPage {
    readonly page: Page;
    readonly cartBadge: Locator;
    readonly shoppingCartLink: Locator;
    readonly inventoryItems: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.shoppingCartLink = page.locator('.shopping_cart_link');
        this.inventoryItems = page.locator('.inventory_item');
    }

    async addItemToCart(itemName: string) {
        Logger.step(`Adding item to cart: ${itemName}`);
        // Dynamic locator for the specific item's add to cart button
        // Improved XPath to be more robust or use CSS text selector if possible, keeping it simple for now but robust
        const itemContainer = this.inventoryItems.filter({ hasText: itemName });
        const addToCartButton = itemContainer.locator('button');
        await addToCartButton.click();
    }

    async goToCart() {
        Logger.step('Navigating to Cart');
        await this.shoppingCartLink.click();
    }

    async getCartCount(): Promise<number> {
        if (await this.cartBadge.isVisible()) {
            const text = await this.cartBadge.textContent();
            return parseInt(text || '0', 10);
        }
        return 0;
    }
}
