import {Page, expect, Locator} from "@playwright/test"

export class LoginPage {

    readonly page: Page
    
    constructor (page: Page) {
        this.page = page
    }

    locators() {
        return {
              welcomeTitle : this.page.locator('.login-welcome-title div'),
              description : this.page.locator('.login-description div'),
            // bulletsTitle
            // bullet1
            // bullet2
            // bullet3
              signInButton: this.page.locator('.button-text'),
     
        }
    }

    async waitPageOpened() {
        await this.locators().welcomeTitle.waitFor({ state: 'visible' });
    }

      async clickSingInButton() {
        await this.locators().signInButton.waitFor({ state: 'visible' });
        await this.locators().signInButton.click();
    }
 
}