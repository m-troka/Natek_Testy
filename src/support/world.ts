import { setWorldConstructor, World, IWorldOptions } from "@cucumber/cucumber";
import { chromium, Browser, BrowserContext, Page, request, APIRequestContext } from "playwright";
import { Env } from "./env";

export class TestWorld extends World {
  // injected by Cucumber at runtime; declare for TypeScript
  parameters: any;
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  request!: APIRequestContext;

  constructor(options: IWorldOptions) {
    super(options);
    this.parameters = options.parameters;
  }

  async initUI() {
    if (!this.browser) this.browser = await chromium.launch({ headless: true });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
  }

  async initAPI() {
    this.request = await request.newContext({ baseURL: Env.apiBaseUrl });
  }

  async cleanup() {
    await this.request?.dispose().catch(() => {});
    await this.context?.close().catch(() => {});
    await this.browser?.close().catch(() => {});
  }
}

setWorldConstructor(TestWorld);