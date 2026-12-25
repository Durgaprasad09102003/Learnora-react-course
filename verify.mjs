import { chromium } from "playwright-core";
import { preview } from "vite";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4187, strictPort: true },
});
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(6000);
  for (const width of [1366, 375]) {
    await page.setViewportSize({ width, height: 820 });
    for (const path of [
      "/",
      "/course",
      "/lesson/1",
      "/lesson/27",
      "/lesson/29",
      "/projects",
      "/commands",
      "/resources",
    ]) {
      await page.goto("http://127.0.0.1:4187" + path);
      await page.locator("h1").first().waitFor();
      if (path.startsWith("/lesson")) {
        await page.getByText("Examples", { exact: true }).click();
        await page.locator(".output").last().waitFor();
        await page.waitForTimeout(350);
      }
      if (
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        errors.push("Overflow " + width + path);
      console.log(width, path, await page.locator("h1").first().innerText());
    }
  }
  if (errors.length) throw Error(errors.join(", "));
} finally {
  await browser.close();
  server.httpServer.close();
}
