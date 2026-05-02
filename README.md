# ai-button-extension-tests

1. npm install

2. npx playwright install 


Project structure:
playwrite-tests/
├── playwright.config.ts       # Playwright configuration
├── config
│   └── browserSetup.ts       # Browser setup and extension management
├── page-objects/             # Page object classes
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

