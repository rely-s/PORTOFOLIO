const { chromium } = require("playwright");
const Axe = require("@axe-core/playwright").default;
const fs = require("node:fs");
fs.mkdirSync("qa", { recursive: true });
(async () => {
  const browser = await chromium.launch({ channel: "msedge" });
  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    page.on("pageerror", console.error);
    page.on("console", (m) => {
      if (m.type() === "error") console.error(m.text(),m.location());
    });
    const base = "http://localhost:3137";
    const routes = [
      "",
      "work",
      "about",
      "lab",
      "contact",
      ...fs
        .readdirSync(".next/server/app/work")
        .filter((f) => f.endsWith(".html"))
        .map((f) => "work/" + f.slice(0, -5)),
    ];
    console.log(routes);
    for (const width of [1440, 375, 768, 1024, 320]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of routes) {
        const res = await page.goto(base + "/" + route);
        await page.evaluate(() => document.fonts.ready);
        if (
          res.status() != 200 ||
          (await page.evaluate(
            () =>
              document.documentElement.scrollWidth > innerWidth ||
              document.querySelectorAll("h1").length !== 1,
          ))
        )
          console.error(width, route, res.status());
        if (width === 1440 || width === 375) {
          await page.screenshot({
            path: "qa/" + width + "-" + route.replace("/", "-") + ".png",
            fullPage: true,
          });
          if (width === 1440) {
            const violations = (
              await new Axe({ page })
                .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
                .analyze()
            ).violations;
            if (violations.length)
              console.log(
                route,
                violations.map((v) => [v.id, v.nodes[0].target]),
              );
          }
        }
      }
      console.log(width, "done");
    }
    await page.goto(base);
    await page.waitForTimeout(400);
    const menu = page.getByRole("button", { name: "Menu" });
    await menu.press("Enter");
    await page.keyboard.press("Escape");
    if ((await menu.getAttribute("aria-expanded")) !== "false")
      throw Error("escape");
    await menu.click();
    await page.locator("nav a").first().click();
    await page.waitForURL("**/work");
    for (const c of ["Mobile", "Research", "Web", "AI & Data", "All"]) {
      await page.getByRole("button", { name: c, exact: true }).click();
      console.log(c, await page.locator(".card").count());
    }
    const input = page.getByRole("searchbox");
    await input.fill("PostGIS");
    await page.locator(".card").first().waitFor();
    console.log("PostGIS", await page.locator(".card").count());
    await input.fill("xxxxxx");
    await page.getByText("Clear filters").click();
    await page.locator(".card").first().click();
    await page.waitForURL("**/work/sumbar");
    console.log("passed");
  } finally {
    await browser.close();
  }
})();
