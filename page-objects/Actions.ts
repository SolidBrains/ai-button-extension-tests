import {Locator, Page} from "@playwright/test" 

export class Actions {
    readonly page: Page
    
    constructor (page: Page) {
        this.page = page;  
    }

    async selectText(locator: Locator, start: number = 5, end: number = 100) {
        
        const box = await locator.boundingBox();
        if (!box) {
            throw new Error('Element not found');
        }
        await this.page.mouse.move(box.x + start, box.y + box.height / 2); // Move to start position
        await this.page.mouse.down(); // Press mouse button
        await this.page.mouse.move(box.x + end, box.y + box.height / 2); // Drag to the right
        await this.page.mouse.up(); // Release mouse button
    }

  
}