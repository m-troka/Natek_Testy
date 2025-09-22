import { After, Before, setDefaultTimeout, Status } from "@cucumber/cucumber";
import { TestWorld } from "../support/world";
import fs from "node:fs";
import path from "node:path";

setDefaultTimeout(120_000);

const ARTIFACTS = path.resolve("artifacts");
if (!fs.existsSync(ARTIFACTS)) fs.mkdirSync(ARTIFACTS, { recursive: true });

Before({ tags: "@ui" }, async function (this: TestWorld) {
  await this.initUI();
  await this.context.tracing.start({ screenshots: true, snapshots: true });
});

Before({ tags: "@api" }, async function (this: TestWorld) {
  await this.initAPI();
});

After(async function (this: TestWorld, scenario) {
  const failed = scenario.result?.status === Status.FAILED;

  if (failed && this.page) {
    const name = scenario.pickle.name.replace(/[^a-z0-9-_]+/gi, "_");
    const shot = path.join(ARTIFACTS, `${name}.png`);
    await this.page.screenshot({ path: shot, fullPage: true }).catch(() => {});
    if (fs.existsSync(shot)) {
      const attach = (this as any).attach?.bind(this);
      if (attach) await attach(fs.readFileSync(shot), "image/png");
    }
  }

  if (this.context) {
    const tracePath = path.join(ARTIFACTS, `${Date.now()}-trace.zip`);
    await this.context.tracing.stop({ path: tracePath }).catch(() => {});
    if (failed && fs.existsSync(tracePath)) {
      const attach = (this as any).attach?.bind(this);
      if (attach) await attach(fs.readFileSync(tracePath), "application/zip");
    }
  }

  await this.cleanup();
});