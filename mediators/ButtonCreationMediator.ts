

export function createTextButton(name: string, prompt: string) {
    
    mainModePage.clickCreateButton();
    
    buttonDetailsPage.typeName(name);
    buttonDetailsPage.typeAiPrompt(prompt);
    buttonDetailsPage.selectIcon();
    buttonDetailsPage.clickCreateButton();
    buttonDetailsPage.clickStep();

    buttonAppearancePage.selectSidePanel();
    buttonAppearancePage.clickStep();

    const isCheckboxEnabled = false;
    buttonAlmostDonePage.selectButtonLabelCheckbox(isCheckboxEnabled);
    buttonAlmostDonePage.clickCreateButton();
}