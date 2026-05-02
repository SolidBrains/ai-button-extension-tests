import {Page} from "@playwright/test"
import { MainModal } from './MainModal';
import { ButtonCreationPage } from './ButtonCreationPage';
import { Actions } from './Actions';
import { FloatingButtons } from './FloatingButtons';

export class PageContainer {

    readonly page: Page
    mainModal: MainModal;
    buttonCreationModal: ButtonCreationPage;
    actions: Actions;
    floatingButtons: FloatingButtons;

    constructor (page: Page) {
        this.page = page
        this.mainModal = new MainModal(page);
        this.buttonCreationModal = new ButtonCreationPage(page)
        this.actions = new Actions(page)
        this.floatingButtons = new FloatingButtons(page)
    }
}