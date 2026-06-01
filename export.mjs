import {spawn} from "child_process";
import {existsSync, mkdirSync, writeFileSync} from "fs";
import {resolve} from "path";
import {PDFDocument} from "pdf-lib";
import {chromium} from "playwright";

const TOTAL_SLIDES = 13;
const OUTPUT_DIR = resolve("./export");
const PORT = 3099;
const WIDTH = 1920;
const HEIGHT = 1080;

async function waitForServer() {
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      const response = await fetch(`http://localhost:${PORT}/deck`);
      if (response.ok) return true;
    } catch {}
    await new Promise((resolveWait) => setTimeout(resolveWait, 1000));
  }
  return false;
}

async function main() {
  if (!existsSync(OUTPUT_DIR)) mkdirSync(OUTPUT_DIR);

  const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    stdio: ["pipe", "pipe", "pipe"],
    env: {...process.env},
  });

  server.stderr.on("data", (data) => process.stderr.write(data));
  server.stdout.on("data", (data) => process.stdout.write(data));

  const ready = await waitForServer();
  if (!ready) {
    server.kill();
    throw new Error("Next server did not start in time.");
  }

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: {width: WIDTH, height: HEIGHT},
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();
  const slideImages = [];

  for (let index = 0; index < TOTAL_SLIDES; index++) {
    await page.goto(`http://localhost:${PORT}/deck?slide=${index + 1}`, {
      waitUntil: "networkidle",
    });
    await page.evaluate(() => {
      document.querySelectorAll(".nav-hint, .slide-counter").forEach((el) => {
        if (el instanceof HTMLElement) el.style.display = "none";
      });
    });
    const slide = await page.locator(".slide").first();
    slideImages.push(await slide.screenshot());
    console.log(`Captured slide ${index + 1}/${TOTAL_SLIDES}`);
  }

  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle("Manila Pen - Storefront Deck");
  pdfDoc.setAuthor("Bscale Labs");
  pdfDoc.setCreator("Bscale Labs Deck Builder");

  for (const imageBytes of slideImages) {
    const image = await pdfDoc.embedPng(imageBytes);
    const pdfPage = pdfDoc.addPage([image.width, image.height]);
    pdfPage.drawImage(image, {x: 0, y: 0, width: image.width, height: image.height});
  }

  writeFileSync(
    resolve(OUTPUT_DIR, "manila-pen-storefront-deck.pdf"),
    await pdfDoc.save(),
  );

  await browser.close();
  server.kill();
  console.log("Exported ./export/manila-pen-storefront-deck.pdf");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
