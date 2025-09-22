import { Given, When, Then } from "@cucumber/cucumber";
import { strict as assert } from "assert";
import { TestWorld } from "../support/world";
import { Env } from "../support/env";
import { LoginPage } from "../pages/login.page";
import { InventoryPage } from "../pages/inventory.page";
import { CartPage } from "../pages/cart.page";
import { CheckoutPage } from "../pages/checkout.page";
import { CheckoutOverviewPage } from "../pages/checkoutOverview.page";
import { CheckoutCompletePage } from "../pages/checkoutComplete.page";

Given('I am on the SauceDemo login page', async function (this: TestWorld) {
  const login = new LoginPage(this.page);
  await login.open();
});

Given('I log in with valid credentials', async function (this: TestWorld) {
  const login = new LoginPage(this.page);
  await login.login(Env.saucedemoUser, Env.saucedemoPass);
  await this.page.waitForURL('**/inventory.html');
});

When('I add the product {string} to the cart', async function (this: TestWorld, name: string) {
  const inv = new InventoryPage(this.page);
  await inv.addToCart(name);
});

When('I open the cart', async function (this: TestWorld) {
  const inv = new InventoryPage(this.page);
  await inv.openCart();
  await this.page.waitForURL('**/cart.html');
});

When('I proceed to checkout with:', async function (this: TestWorld, table: any) {
  const row = table.hashes()[0];
  const cart = new CartPage(this.page);
  await cart.proceedToCheckout();
  const info = new CheckoutPage(this.page);
  await info.fillYourInfo(row.firstName, row.lastName, row.postalCode);
});


When('I complete the order', async function (this: TestWorld) {
  const overview = new CheckoutOverviewPage(this.page);
  await overview.finish();
});

Then('I should see the order confirmation', async function (this: TestWorld) {
  const complete = new CheckoutCompletePage(this.page);
  assert.equal(await complete.isComplete(), true);
});

When('I remove the product {string} from the cart', async function (this: TestWorld, name: string) {
  const cart = new CartPage(this.page);
  await cart.removeProduct(name);
});

Then('the cart should be empty', async function (this: TestWorld) {
  const cart = new CartPage(this.page);
  const empty = await cart.isEmpty();
  if (!empty) {
    const count = (await this.page.$$('.cart_item')).length;
    throw new Error(`Expected empty cart, but found ${count} item(s).`);
  }
});