import { chromium } from "playwright";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";

const windowsChrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || (existsSync(windowsChrome) ? windowsChrome : undefined),
  headless: true,
});
const output = process.env.SCREENSHOT_DIR;
try {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const page = await browser.newPage({ viewport });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto(process.env.PORTFOLIO_URL || "http://localhost:3000", { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1400);
    if (output) await page.screenshot({ path: `${output}/portfolio-${viewport.width}.png` });
    const ids = ["about", "skills", "projects", "journey", "experience", "building", "achievements", "contact"];
    for (const id of ids) {
      const section = page.locator("#" + id);
      await section.scrollIntoViewIfNeeded();
      await page.waitForTimeout(1000);
      assert(await section.isVisible(), id + " missing");
      if (output) await page.screenshot({ path: `${output}/portfolio-${viewport.width}-${id}.png` });
    }
    assert.equal(await page.locator(".project-card").count(), 5);
    await page.getByRole("button", { name: "View certificate" }).first().click();
    assert(await page.getByRole("dialog").isVisible());
    await page.getByRole("button", { name: "Close certificate" }).click();
    assert.equal(await page.getByRole("dialog").count(), 0);
    await page.getByRole("button", { name: "RAG", exact: true }).click();
    assert.equal(await page.getByRole("button", { name: "RAG", exact: true }).getAttribute("aria-pressed"), "true");
    await page.locator(".project-card a").first().click();
    await page.waitForURL("**/projects/edusarthi-ai");
    await page.goto(process.env.PORTFOLIO_URL || "http://localhost:3000", { waitUntil: "domcontentloaded", timeout: 60000 });
    const overflow = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
      elements: [...document.querySelectorAll("body *")].filter(e => e.getBoundingClientRect().right > innerWidth + 1).slice(0, 12).map(e => [e.tagName, e.className?.toString().slice(0, 100), Math.round(e.getBoundingClientRect().right)])
    }));
    assert(overflow.width <= overflow.viewport, JSON.stringify(overflow));
    await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
    assert(await page.locator("#hero").isVisible());
    assert.deepEqual(errors, []);
    console.log(`${viewport.width}px: sections, refresh, overflow and runtime errors checked`);
    await page.close();
  }
} finally { await browser.close(); }
