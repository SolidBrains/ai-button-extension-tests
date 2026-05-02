import { Locator, expect } from "@playwright/test";
import { PageContainer } from "../page-objects/PageContainer";

export class LocatorValidator {
    constructor(protected readonly pages: PageContainer) {}

    async validateLabel(locator: Locator, expectedLabel: string) {
        await expect(locator).toHaveText(expectedLabel);
    }

    async validateLabelIsNotPresent(locator: Locator) {
        await expect(locator).not.toBeVisible();
    }
}