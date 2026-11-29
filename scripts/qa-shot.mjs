import { chromium } from "playwright";
import { mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "..", "shots");
mkdirSync(outDir, { recursive: true });

const url = process.env.QA_URL || "http://127.0.0.1:4173/";

async function shot(name, size) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: size.w, height: size.h },
    deviceScaleFactor: 1,
  });

  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(800);

  await page.evaluate(async () => {
    const step = Math.max(200, Math.floor(window.innerHeight * 0.8));
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 100));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(600);

  const metrics = await page.evaluate(async () => {
    await Promise.all(
      [...document.images].map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((res) => {
              img.addEventListener("load", () => res());
              img.addEventListener("error", () => res());
            }),
      ),
    );
    const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
    const broken = [...document.images]
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.src);
    const body = document.body.textContent || "";
    const czechHints = [
      "DVOŘÁK",
      "Nezávazná poptávka",
      "Služby",
      "Realizace",
      "Kontakt",
    ];
    const missingCzech = czechHints.filter((t) => !body.toUpperCase().includes(t.toUpperCase()));
    const hasCanvas = !!document.querySelector("canvas");
    const bg = getComputedStyle(document.body).backgroundColor;
    return {
      overflow,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      broken,
      missingCzech,
      hasCanvas,
      bg,
      title: document.title,
    };
  });

  const file = join(outDir, `${name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  await browser.close();
  return { name, file, metrics, errors };
}

const results = [await shot("desktop-1440", { w: 1440, h: 900 }), await shot("mobile-375", { w: 375, h: 812 })];

let fail = false;
for (const r of results) {
  console.log(`\n=== ${r.name} ===`);
  console.log(JSON.stringify({ metrics: r.metrics, errors: r.errors }, null, 2));
  if (
    r.metrics.overflow ||
    r.metrics.broken.length ||
    r.metrics.missingCzech.length ||
    r.metrics.hasCanvas ||
    r.errors.length
  ) {
    fail = true;
  }
}

if (fail) {
  console.error("\nQA: FAIL");
  process.exit(1);
}
console.log("\nQA: PASS");
