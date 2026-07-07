import fs from "node:fs/promises";
import path from "node:path";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const ROOT = path.resolve(import.meta.dirname, "..");
const SCREENSHOTS = path.join(ROOT, "screenshots");
const OUT = path.join(ROOT, "rendered-pptx", "kingsway-agent-era-orders-html-rendered.pptx");
const SLIDE_COUNT = 16;

const deck = Presentation.create({ slideSize: { width: 1280, height: 720 } });

for (let index = 1; index <= SLIDE_COUNT; index += 1) {
  const slide = deck.slides.add();
  const imagePath = path.join(SCREENSHOTS, `slide-${String(index).padStart(2, "0")}.png`);
  const bytes = await fs.readFile(imagePath);
  slide.images.add({
    blob: bytes,
    contentType: "image/png",
    alt: `Rendered slide ${index}`,
    fit: "cover",
    position: { left: 0, top: 0, width: 1280, height: 720 },
  });
}

await fs.mkdir(path.dirname(OUT), { recursive: true });
const pptx = await PresentationFile.exportPptx(deck);
await pptx.save(OUT);
console.log(OUT);
