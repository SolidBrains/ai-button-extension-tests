# ai-button-extension-tests

# Installation and Setup 

1. npm install
2. npx playwright install 
3. In vs code install "Playwright Test for VS Code" extension
4. Put dist directory of the extension in extension folder so it becomes extension/dist  



Project structure:
playwrite-tests/
├── playwright.config.ts       # Playwright configuration
├── config
│   └── browserSetup.ts       # Browser setup and extension management
├── mediators
│   └── Access.ts - Group of page actions function calls, to to Login or Log out from the extension
├── page-objects/             # Page object classes
│   └── external-pages/          # Page objects for external Websites (ebay, amazon etc)
│   ├── ButtonCreationPage.ts
│   ├── MainModal.ts
│   ├── FloatingButtons.ts
│   └── PageContainer.ts
├── validators/               # Validation classes
│   ├── LocatorValidator.ts
│   ├── MainModalValidator.ts
│   └── ValidatorContainer.ts
└── tests/                    # Test specs
    ├── button-creation/
    │   └── button-creation-test.spec.ts
    ├── modal/
    └── side-output/


====================================

Framework Structure:

config - this folder contains code for setting up the browser and extension

mediators -  this contains collection of groups page object methods related to interaction with extension. (So if test case needs to navigate between different pages of extension, it will use mediator )

Example:
Access.ts - Group of page actions function calls, to to Login or Log out from the extension. 
ButtonCreation.ts - Group of page actions function calls, to create button, all the steps with creation, opening modal, filling form, exact