import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const ROOT = path.resolve(import.meta.dirname, "..");
const HTML = path.join(ROOT, "index.html");
const OUT = path.join(ROOT, "screenshots");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const SLIDE_COUNT = 16;
const PROFILE = path.join(ROOT, ".chrome-profile");
const requested = process.argv.slice(2).map((value) => Number(value)).filter((value) => Number.isInteger(value) && value >= 1 && value <= SLIDE_COUNT);
const slideNumbers = requested.length ? requested : Array.from({ length: SLIDE_COUNT }, (_, index) => index + 1);

await fs.mkdir(OUT, { recursive: true });
await fs.mkdir(PROFILE, { recursive: true });

for (const index of slideNumbers) {
  const output = path.join(OUT, `slide-${String(index).padStart(2, "0")}.png`);
  const url = `${pathToFileURL(HTML).href}?capture=${index}`;
  await execFileAsync(CHROME, [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--disable-software-rasterizer",
    "--hide-scrollbars",
    `--user-data-dir=${PROFILE}`,
    "--force-device-scale-factor=2",
    "--window-size=1280,720",
    `--screenshot=${output}`,
    url,
  ], { timeout: 30000 });
  console.log(output);
}
