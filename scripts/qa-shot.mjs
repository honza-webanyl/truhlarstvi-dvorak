import { chromium } from "playwright";
import { mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "..", "shots");
mkdirSync(outDir, { recursive: true });
const url = process.env.QA_URL || "http://127.0.0.1:5173/";

async function shot(name, size) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: size.w, height: size.h } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(1000);
  await page.evaluate(() => {
    document.querySelector(".hero-visual")?.classList.add("is-revealed");
  });
  await page.evaluate(async () => {
    const step = Math.max(220, Math.floor(window.innerHeight * 0.75));
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);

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
    const broken = [...document.images]
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((i) => i.src);
    const body = (document.body.textContent || "").toUpperCase();
    const hints = ["DVOŘÁK", "POPTEJTE NEZÁVAZNĚ", "ZAVOLEJTE ROVNOU", "REALIZACE", "KONTAKT"];
    const smallTaps = [...document.querySelectorAll("a.btn, button.btn, .mobile-bar a")]
      .map((el) => {
        const r = el.getBoundingClientRect();
        return { t: el.textContent?.trim(), h: r.height, w: r.width };
      })
      .filter((x) => x.h > 0 && x.h < 44);
    return {
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      broken,
      missingCzech: hints.filter((t) => !body.includes(t)),
      hasCanvas: !!document.querySelector("canvas"),
      bg: getComputedStyle(document.body).backgroundColor,
      tel: !!document.querySelector('a[href^="tel:"]'),
      smallTaps,
      title: document.title,
    };
  });

  await page.screenshot({ path: join(outDir, `${name}.png`), fullPage: false });
  await browser.close();
  return { name, metrics, errors };
}

const results = [
  await shot("desktop-1440", { w: 1440, h: 900 }),
  await shot("mobile-375", { w: 375, h: 812 }),
];

let fail = false;
for (const r of results) {
  console.log(`\n=== ${r.name} ===`);
  console.log(JSON.stringify(r, null, 2));
  if (
    r.metrics.overflow ||
    r.metrics.broken.length ||
    r.metrics.missingCzech.length ||
    r.metrics.hasCanvas ||
    !r.metrics.tel ||
    (r.name === "mobile-375" && r.metrics.smallTaps.length) ||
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
