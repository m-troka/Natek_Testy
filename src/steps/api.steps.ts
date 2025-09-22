import { When, Then } from "@cucumber/cucumber";
import { strict as assert } from "assert";
import { TestWorld } from "../support/world";

let lastStatus = 0;
let lastJson: any;

When('I request GET {string}', async function (this: TestWorld, path: string) {
  const res = await this.request.get(path);
  lastStatus = res.status();
  try { lastJson = await res.json(); } catch { lastJson = null; }
});

Then('the response status should be {int}', function (this: TestWorld, expected: number) {
  assert.equal(lastStatus, expected);
});

Then('the JSON array length should be {int}', function (this: TestWorld, expected: number) {
  assert.ok(Array.isArray(lastJson), 'Response is not an array');
  assert.equal(lastJson.length, expected);
});
