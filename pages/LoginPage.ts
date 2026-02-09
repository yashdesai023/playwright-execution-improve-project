import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../utils/Logger';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async navigate() {
        Logger.step('Navigating to Login Page');
        await this.page.goto('/');
        await expect(this.usernameInput).toBeVisible();
    }

    async login(username: string, password: string) {
        Logger.step(`Attempting login for user: ${username}`);
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async getErrorMessage() {
        Logger.info('Retrieving error message');
        return this.errorMessage.textContent();
    }
}
