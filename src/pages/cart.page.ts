import { BasePage } from "./base.page";

export class CartPage extends BasePage {
  private checkoutBtn = "[data-test=\"checkout\"]";

  removeButtonFor(name: string) {
    const s = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
    return `[data-test="remove-${s}"]`;
  }

  async removeProduct(name: string) {
    await this.page.click(this.removeButtonFor(name));
  }

  async proceedToCheckout() {
    await this.page.click(this.checkoutBtn);
  }

  async isEmpty(): Promise<boolean> {
    return (await this.page.$$('.cart_item')).length === 0;
  }
}