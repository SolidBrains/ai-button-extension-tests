import {Locator, Page} from "@playwright/test"

export class FloatingButtons {
    readonly page: Page


    constructor (page: Page) {
        this.page = page;  
    }

    locators () {
        return {
            name: this.page.getByPlaceholder('Button name'),
            description: this.page.getByPlaceholder('Button description'),
        }
    }
    


}