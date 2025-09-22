import { BasePage } from "./base.page";
import { Env } from "../support/env";

export class LoginPage extends BasePage {
  private username = "[data-test=\"username\"]";
  private password = "[data-test=\"password\"]";
  private loginBtn = "[data-test=\"login-button\"]";

  async open() { await this.goto(Env.saucedemoUrl); }

  async login(user: string, pass: string) {
    await this.page.fill(this.username, user);
    await this.page.fill(this.password, pass);
    await this.page.click(this.loginBtn);
  }
}