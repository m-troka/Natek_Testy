import { BasePage } from "./base.page";

export class CheckoutCompletePage extends BasePage {
  async isComplete(): Promise<boolean> {
    const h2 = await this.page.textContent('.complete-header');
    return (h2 ?? '').includes('Thank you for your order!');
  }
}