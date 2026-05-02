import { PageContainer } from "../page-objects/PageContainer";
import { MainModalValidator } from "./MainModalValidator";

export class ValidatorContainer {

    readonly mainModalValidator: MainModalValidator;

    constructor(private readonly pages: PageContainer) {
        this.mainModalValidator = new MainModalValidator(pages);
    }
}