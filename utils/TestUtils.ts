import { Page } from '@playwright/test';

export class TestUtils {
    static async debug(page: Page) {
        await page.pause();
    }
}
