import { BasePage } from "./base.page";

const slug = (name: string) => name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

export class InventoryPage extends BasePage {
  private cartLink = "[data-test=\"shopping-cart-link\"]";

  addButtonFor(name: string) {
    const s = slug(name);
    return `[data-test="add-to-cart-${s}"]`;
  }

  async addToCart(name: string) {
    await this.page.click(this.addButtonFor(name));
  }

  async openCart() {
    await this.page.click(this.cartLink);
  }
}