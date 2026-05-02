import {Locator, Page} from "@playwright/test"

export class ButtonCreationPage {
    readonly page: Page


    constructor (page: Page) {
        this.page = page;  
    }

    locators () {
        return {
            name: this.page.getByPlaceholder('Button name'),
            description: this.page.getByPlaceholder('Button description'),
            aiPrompt: this.page.getByPlaceholder('AI prompt'),
            createButton: this.page.getByRole('button', { name: 'Create', exact: true }),
            selectIconToggle: this.page.getByRole('button', { name: 'Select Icon' }),

            iconsToggles: {
                fontAwesome: this.page.getByText('Font Awesome Icons'),
                materialIcons: this.page.getByText('Material Design Icons'),
                antDesignIcons: this.page.getByText('Ant Design Icons'),
                bootstrapIcons: this.page.getByText('Bootstrap Icons')
            }
        }
    }

    async typeName(name: string) {
        await this.locators().name.fill(name);
    }

    async typeDescription(description: string) {
        await this.locators().description.fill(description);
    }

    async typeAiPrompt(aiPrompt: string) {
        await this.locators().aiPrompt.fill(aiPrompt);
    }

    async selectIcon() {
        await this.locators().selectIconToggle.click();
        await this.locators().iconsToggles.bootstrapIcons.click();
        await this.page.getByRole('button', { name: 'Bs0Circle', exact: true }).click();
    }
    
    async clickCreateButton() {
        await this.locators().createButton.scrollIntoViewIfNeeded()
        await this.locators().createButton.click();
    }
}