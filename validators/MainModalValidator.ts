import { PageContainer } from '../page-objects/PageContainer';
import  { LocatorValidator }  from './LocatorValidator';


export class MainModalValidator extends LocatorValidator {
    constructor(pages: PageContainer) {
        super(pages)
    }

    async validateButtonCreated(buttonName: string) {
        const buttons = await this.pages.mainModal.getListOfButtons();
        const button = buttons.filter(async (button) => {
            return await button.textContent() ===  buttonName;
        });
        if (button.length === 0) {
            throw new Error(`Button ${buttonName} not found`);
        }
    }
}