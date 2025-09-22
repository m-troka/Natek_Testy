module.exports = {
  default: {
    requireModule: ["ts-node/register"],
    require: [
      "src/support/world.ts",
      "src/steps/**/*.ts"
    ],
    format: [
      "html:reports/cucumber.html",
      "json:reports/cucumber_report.json",
      "progress"
    ],
    paths: ["features/**/*.feature"],
    parallel: 1
  }
};
