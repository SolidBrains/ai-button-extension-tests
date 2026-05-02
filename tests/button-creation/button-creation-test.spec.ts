import { test, Page, BrowserContext } from '@playwright/test';
import launchBrowserWithExtension from '../../browserSetup';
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


test.describe.serial ('Floating button suite', () => {

  const buttonName = 'Translate'

  test('Button creation test', async () => {
    
    const buttonDescription = 'Please translate this text to Russian'
    const buttonAiPrompt = 'Translate the following text to Russian, be accurate, precise and concise, here is the text: '

    // open extension   
    await pages.mainModal.waitPageOpened()
    await pages.mainModal.clickCreateButton()

    // create button
    await pages.buttonCreationModal.typeName(buttonName)
    await pages.buttonCreationModal.typeDescription(buttonDescription)
    await pages.buttonCreationModal.typeAiPrompt(buttonAiPrompt)
    await pages.buttonCreationModal.selectIcon()
    await pages.buttonCreationModal.clickCreateButton()

    // assert button is created
    await validators.mainModalValidator.validateButtonCreated(buttonName) 
    
  });


  test('Wikipedia after text selection', async () => {
    
    const wikiUrl = 'https://en.wikipedia.org/wiki/Adventure_International'
    const locator = '[id="firstHeading"] > .mw-page-title-main'
   
    await page.goto(wikiUrl)
 
    await page.locator(locator).waitFor({ state: 'visible' })
    await pages.actions.selectText(page.locator(locator).first(), 5, 130)


    console.log('Text selected')
  });

});
