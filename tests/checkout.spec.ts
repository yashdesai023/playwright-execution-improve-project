import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('E2E Scenarios @e2e @regression', () => {
    test('End to End Checkout Flow', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const checkoutPage = new CheckoutPage(page);

        await test.step('Login', async () => {
            await loginPage.navigate();
            await loginPage.login(process.env.STANDARD_USER!, process.env.PASSWORD!);
        });

        await test.step('Add items to cart', async () => {
            await inventoryPage.addItemToCart('Sauce Labs Backpack');
            await inventoryPage.addItemToCart('Sauce Labs Bike Light');
            expect(await inventoryPage.getCartCount()).toBe(2);
        });

        await test.step('Proceed to Checkout', async () => {
            await inventoryPage.goToCart();
            await checkoutPage.startCheckout();
            await checkoutPage.fillDetails('John', 'Doe', '12345');
        });

        await test.step('Finish Checkout', async () => {
            await checkoutPage.finishCheckout();
            const message = await checkoutPage.getCompleteMessage();
            expect(message).toBe('Thank you for your order!');
        });
    });
});
