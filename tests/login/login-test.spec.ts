import { test, Page, BrowserContext } from '@playwright/test';
import launchBrowserWithExtension from '../../config/browserSetup';
import { PageContainer } from '../../page-objects/PageContainer';
import { ValidatorContainer } from '../../validators/ValidatorContainer';

let page: Page;
let context: BrowserContext;
let pages: PageContainer
let validators: ValidatorContainer

test.beforeAll(async () => {
  const { pContext, pPage } = await launchBrowserWithExtension();
  context = pContext;
  page = pPage;
  pages = new PageContainer(page);
  validators = new ValidatorContainer(pages);
});

test.afterAll(async () => {
  await context.close();
});


test.describe.serial('Floating button suite', () => {

  const buttonName = 'Translate'

  test('[LOG-01 - LOG-10]: Login Test ', async () => {


    // open extension   
    
    await pages.loginPage.waitPageOpened()
    await pages.loginPage.clickSingInButton()
    // await pages.mainModal.clickCreateButton()

    // // create button
    // await pages.buttonCreationModal.typeName(buttonName)
    // await pages.buttonCreationModal.typeDescription(buttonDescription)
    // await pages.buttonCreationModal.typeAiPrompt(buttonAiPrompt)
    // await pages.buttonCreationModal.selectIcon()
    // await pages.buttonCreationModal.clickCreateButton()

    // // assert button is created
    // await validators.mainModalValidator.validateButtonCreated(buttonName)

  });

});
