import { chromium, BrowserContext, Page } from '@playwright/test';
import path from 'path';

const EXTENSION_PATH = path.resolve(__dirname, '../extension/dist');

/**
 * Launches a browser with the extension loaded and navigates to its index page.
 * Uses dynamic extension ID detection to be robust across different environments.
 */
async function launchBrowserWithExtension(): Promise<{ pContext: BrowserContext, pPage: Page }> {
  const pContext: BrowserContext = await chromium.launchPersistentContext('', {
    headless: false,
    args: [
      `--disable-extensions-except=${EXTENSION_PATH}`,
      `--load-extension=${EXTENSION_PATH}`,
      '--enable-automation'
    ]
  });

  // Find extension ID dynamically via the service worker
  let [worker] = pContext.serviceWorkers();
  if (!worker) {
    worker = await pContext.waitForEvent('serviceworker');
  }
  const extensionId = worker.url().split('/')[2];

  const pPage: Page = await pContext.newPage();
  await pPage.goto(`chrome-extension://${extensionId}/index.html`);
  
  return { pContext: pContext, pPage: pPage };
}

export default launchBrowserWithExtension;

