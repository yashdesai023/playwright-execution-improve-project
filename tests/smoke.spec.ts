import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Smoke Tests - Login @smoke @regression', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
    });

    test('Login success', async ({ page }) => {
        await loginPage.login(process.env.STANDARD_USER!, process.env.PASSWORD!);
        await expect(page).toHaveURL(/.*inventory.html/);
    });

    test('Login locked out user', async ({ page }) => {
        await loginPage.login(process.env.LOCKED_OUT_USER!, process.env.PASSWORD!);
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
    });
});
