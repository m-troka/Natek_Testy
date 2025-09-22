import { BasePage } from "./base.page";

export class CheckoutPage extends BasePage {
  private firstName = "[data-test=\"firstName\"]";
  private lastName = "[data-test=\"lastName\"]";
  private postalCode = "[data-test=\"postalCode\"]";
  private continueBtn = "[data-test=\"continue\"]";

  async fillYourInfo(first: string, last: string, code: string) {
    await this.page.fill(this.firstName, first);
    await this.page.fill(this.lastName, last);
    await this.page.fill(this.postalCode, code);
    await this.page.click(this.continueBtn);
  }
}