---
applyTo:
  - playwrite-tests/**
description: Create Playwright tests using Page Object Model with validators
---

# Playwright Testing Standards

## Architecture Overview

The test suite follows the **Page Object Model (POM)** pattern with separate validators:

```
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
```

## Page Object Model Pattern

### Page Object Template

```typescript
import { Locator, Page } from '@playwright/test'

export class FeaturePage {
    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    /**
     * Define all locators in a centralized method
     */
    locators() {
        return {
            // Form fields
            nameInput: this.page.getByPlaceholder('Enter name'),
            emailInput: this.page.getByPlaceholder('Enter email'),
            
            // Buttons
            submitButton: this.page.getByRole('button', { name: 'Submit', exact: true }),
            cancelButton: this.page.getByRole('button', { name: 'Cancel' }),
            
            // Toggles/Dropdowns
            categoryToggle: this.page.getByRole('button', { name: 'Select Category' }),
            
            // Nested locators
            categories: {
                technology: this.page.getByText('Technology'),
                business: this.page.getByText('Business'),
                education: this.page.getByText('Education')
            },
            
            // Dynamic selectors
            getItemByName: (name: string) => 
                this.page.getByRole('listitem', { name }),
        }
    }

    /**
     * Action methods
     */
    async fillName(name: string) {
        await this.locators().nameInput.fill(name)
    }

    async fillEmail(email: string) {
        await this.locators().emailInput.fill(email)
    }

    async selectCategory(category: 'technology' | 'business' | 'education') {
        await this.locators().categoryToggle.click()
        await this.locators().categories[category].click()
    }

    async submitForm() {
        await this.locators().submitButton.scrollIntoViewIfNeeded()
        await this.locators().submitButton.click()
    }

    async clickCancel() {
        await this.locators().cancelButton.click()
    }
}
```

### Real Example: ButtonCreationPage

```typescript
import { Locator, Page } from '@playwright/test'

export class ButtonCreationPage {
    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    locators() {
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
        await this.locators().name.fill(name)
    }

    async typeDescription(description: string) {
        await this.locators().description.fill(description)
    }

    async typeAiPrompt(aiPrompt: string) {
        await this.locators().aiPrompt.fill(aiPrompt)
    }

    async selectIcon() {
        await this.locators().selectIconToggle.click()
        await this.locators().iconsToggles.bootstrapIcons.click()
        await this.page.getByRole('button', { name: 'Bs0Circle', exact: true }).click()
    }
    
    async clickCreateButton() {
        await this.locators().createButton.scrollIntoViewIfNeeded()
        await this.locators().createButton.click()
    }
}
```

## Validator Pattern

### Validator Template

```typescript
import { Page, expect } from '@playwright/test'

export class FeatureValidator {
    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    /**
     * Validate element visibility
     */
    async validateElementVisible(selector: string) {
        const element = this.page.locator(selector)
        await expect(element).toBeVisible()
    }

    /**
     * Validate form submission success
     */
    async validateSuccessMessage() {
        const successMsg = this.page.getByText('Successfully submitted')
        await expect(successMsg).toBeVisible()
    }

    /**
     * Validate input has correct value
     */
    async validateInputValue(placeholder: string, expectedValue: string) {
        const input = this.page.getByPlaceholder(placeholder)
        await expect(input).toHaveValue(expectedValue)
    }

    /**
     * Validate element count
     */
    async validateItemCount(selector: string, expectedCount: number) {
        const items = this.page.locator(selector)
        await expect(items).toHaveCount(expectedCount)
    }

    /**
     * Validate navigation
     */
    async validateUrlContains(urlPart: string) {
        await expect(this.page).toHaveURL(new RegExp(urlPart))
    }
}
```

## Writing Test Specs

### Test Template

```typescript
import { test, expect, Page } from '@playwright/test'
import { FeaturePage } from '../page-objects/FeaturePage'
import { FeatureValidator } from '../validators/FeatureValidator'

test.describe('Feature Name Tests', () => {
    let page: Page
    let featurePage: FeaturePage
    let validator: FeatureValidator

    test.beforeEach(async ({ browser }) => {
        // Setup browser and page
        page = await browser.newPage()
        
        // Initialize page objects
        featurePage = new FeaturePage(page)
        validator = new FeatureValidator(page)
        
        // Navigate to starting point
        await page.goto('chrome-extension://YOUR_EXTENSION_ID/index.html')
    })

    test.afterEach(async () => {
        await page.close()
    })

    test('should complete feature workflow successfully', async () => {
        // Arrange
        const testName = 'Test Name'
        const testEmail = 'test@example.com'

        // Act
        await featurePage.fillName(testName)
        await featurePage.fillEmail(testEmail)
        await featurePage.selectCategory('technology')
        await featurePage.submitForm()

        // Assert
        await validator.validateSuccessMessage()
        await validator.validateInputValue('Enter name', testName)
    })

    test('should handle validation errors', async () => {
        // Act - submit without filling required fields
        await featurePage.submitForm()

        // Assert
        const errorMsg = page.getByText('Please fill required fields')
        await expect(errorMsg).toBeVisible()
    })

    test('should cancel form correctly', async () => {
        // Arrange
        await featurePage.fillName('Test')

        // Act
        await featurePage.clickCancel()

        // Assert
        await validator.validateInputValue('Enter name', '')
    })
})
```

## Common Locator Strategies

### Preferred Locators (in order)

1. **By Role** (most semantic)
```typescript
this.page.getByRole('button', { name: 'Submit' })
this.page.getByRole('textbox', { name: 'Username' })
this.page.getByRole('checkbox', { name: 'Accept terms' })
```

2. **By Placeholder**
```typescript
this.page.getByPlaceholder('Enter your name')
this.page.getByPlaceholder('Search...')
```

3. **By Text**
```typescript
this.page.getByText('Welcome', { exact: true })
this.page.getByText(/Welcome to/i) // Regex
```

4. **By Label**
```typescript
this.page.getByLabel('Username')
this.page.getByLabel('Password')
```

5. **By Test ID** (last resort)
```typescript
this.page.getByTestId('submit-button')
```

### Locator Options

```typescript
// Exact match
this.page.getByRole('button', { name: 'Create', exact: true })

// Case insensitive
this.page.getByText('welcome', { exact: false })

// Regex pattern
this.page.getByText(/success/i)

// Combined with has
this.page.getByRole('listitem').filter({ hasText: 'Active' })
```

## Common Test Patterns

### Waiting for Elements

```typescript
// Wait for element to be visible
await this.page.getByText('Loading...').waitFor({ state: 'visible' })

// Wait for element to be hidden
await this.page.getByText('Loading...').waitFor({ state: 'hidden' })

// Scroll into view before interacting
await this.locators().submitButton.scrollIntoViewIfNeeded()
await this.locators().submitButton.click()
```

### Working with Forms

```typescript
async fillCompleteForm(data: FormData) {
    await this.locators().nameInput.fill(data.name)
    await this.locators().emailInput.fill(data.email)
    await this.locators().phoneInput.fill(data.phone)
}

async clearForm() {
    await this.locators().nameInput.clear()
    await this.locators().emailInput.clear()
}
```

### Working with Dropdowns/Toggles

```typescript
async selectOption(optionName: string) {
    // Open dropdown
    await this.locators().dropdown.click()
    
    // Click option
    await this.page.getByText(optionName).click()
}
```

### Dynamic Content

```typescript
async selectItemByIndex(index: number) {
    const items = this.page.getByRole('listitem')
    await items.nth(index).click()
}

async getItemByAttribute(attribute: string, value: string) {
    return this.page.locator(`[${attribute}="${value}"]`)
}
```

## Assertions

### Common Assertions

```typescript
// Visibility
await expect(element).toBeVisible()
await expect(element).toBeHidden()

// Value
await expect(input).toHaveValue('expected value')
await expect(input).toBeEmpty()

// Text content
await expect(element).toHaveText('Expected text')
await expect(element).toContainText('partial text')

// Count
await expect(items).toHaveCount(5)

// Attributes
await expect(element).toHaveAttribute('class', 'active')

// URL
await expect(page).toHaveURL(/dashboard/)
await expect(page).toHaveTitle('My App')
```

## Best Practices

### DO ✅

- Use Page Object Model for all pages
- Centralize locators in `locators()` method
- Use semantic locators (role, label, placeholder)
- Add `scrollIntoViewIfNeeded()` before clicks
- Use `exact: true` for button text to avoid partial matches
- Create validators for complex assertions
- Use meaningful test descriptions
- Clean up with `afterEach`

### DON'T ❌

- Don't use CSS selectors as primary strategy
- Don't duplicate locators across tests
- Don't put assertions in page objects
- Don't use hardcoded waits (`page.waitForTimeout()`)
- Don't test implementation details
- Don't chain too many actions without assertions

## Running Tests

```bash
# Run all tests
npm run test

# Run specific test file
npx playwright test button-creation-test.spec.ts

# Run in headed mode (see browser)
npx playwright test --headed

# Run in debug mode
npx playwright test --debug

# Generate test report
npx playwright show-report
```

## Checklist for New Tests

- [ ] Page object created with `locators()` method
- [ ] Validator created if needed
- [ ] Test spec follows template structure
- [ ] Uses semantic locators (role > placeholder > text)
- [ ] Includes `beforeEach` setup
- [ ] Includes `afterEach` cleanup
- [ ] Tests follow Arrange-Act-Assert pattern
- [ ] Meaningful test descriptions
- [ ] No hardcoded waits
- [ ] Tests are independent (can run in any order)
