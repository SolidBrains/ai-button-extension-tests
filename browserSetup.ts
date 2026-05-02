import { chromium, BrowserContext, Page  } from '@playwright/test';
import path from 'path';

const EXTENSION_PATH = path.join(__dirname, '../dist');
const extensionId = 'nbopedbijlbnleogomjdhjpjkbpjcpcc';

// This setup is now optional since we're handling extension loading in the config
async function launchBrowserWithExtension() : Promise<{ pContext: BrowserContext, pPage: Page }> {
  // Any global setup you need can go here
  const pContext: BrowserContext = await chromium.launchPersistentContext('', {
        headless: false,
        args: [
          `--disable-extensions-except=${EXTENSION_PATH}`,
          `--load-extension=${EXTENSION_PATH}`,
          '--enable-automation'
        ]
      });

    const pPage: Page = await pContext.newPage();
    await pPage.goto(`chrome-extension://${extensionId}/index.html`);
    return { pContext, pPage };

}

export default launchBrowserWithExtension;

