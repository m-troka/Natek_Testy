import { BasePage } from "./base.page";

export class CheckoutOverviewPage extends BasePage {
  private finishBtn = "[data-test=\"finish\"]";
  async finish() { await this.page.click(this.finishBtn); }
}