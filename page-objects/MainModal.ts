import {Page, expect, Locator} from "@playwright/test"

export class MainModal {

    readonly page: Page
    
    constructor (page: Page) {
        this.page = page
    }

    locators() {
        return {
            createButton: this.page.locator('.create-button'),
            buttonContainer: this.page.locator('.button-name')
        }
    }

    async waitPageOpened() {
        //await this.page.waitForSelector('.create-button');
        this.locators().createButton.waitFor({ state: 'visible' });
        expect(this.locators().createButton).toBeVisible();
    }

    async clickCreateButton() {
        await this.locators().createButton.click();
    }

    async getListOfButtons(): Promise<Locator[]> {
        return await this.locators().buttonContainer.all();
    }
}