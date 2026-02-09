import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../utils/Logger';

export class CheckoutPage {
    readonly page: Page;
    readonly checkoutButton: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly completeHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkoutButton = page.locator('#checkout');
        this.firstNameInput = page.locator('#first-name');
        this.lastNameInput = page.locator('#last-name');
        this.postalCodeInput = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');
        this.finishButton = page.locator('#finish');
        this.completeHeader = page.locator('.complete-header');
    }

    async startCheckout() {
        Logger.step('Starting checkout process');
        await this.checkoutButton.click();
    }

    async fillDetails(firstName: string, lastName: string, zip: string) {
        Logger.step(`Filling checkout details for: ${firstName} ${lastName}`);
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(zip);
        await this.continueButton.click();
    }

    async finishCheckout() {
        Logger.step('Completing checkout');
        await this.finishButton.click();
    }

    async getCompleteMessage() {
        await expect(this.completeHeader).toBeVisible();
        return this.completeHeader.textContent();
    }
}
