const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const srcDir = path.join(__dirname, "..", "src");

const smallIcons = new Set([
  "strivo Logo.png",
  "Original Logo.png",
  "Logo-7 1.png",
  "Logo-2 1.png",
  "Logo-2 1_2.png",
  "Logo-4 1.png",
  "Logo-6 1.png",
  "Logo-3 1.png",
  "Logo-5 1.png",
  "calendar 1.png",
  "Arrow.png",
  "Arrow2.png",
  "check-circle.png",
  "arrow-right.png",
]);

const responsiveVariants = [
  { file: "Dashboard.png", out: "Dashboard-sm.webp", width: 768, quality: 82 },
  { file: "Icons.png", out: "Icons-sm.webp", width: 640, quality: 82 },
  { file: "Rectangle 3192.png", out: "Rectangle 3192-sm.webp", width: 640, quality: 82 },
];

async function run() {
  const entries = fs.readdirSync(srcDir).filter((f) => f.toLowerCase().endsWith(".png"));
  let totalPngBytes = 0;
  let totalWebpBytes = 0;

  for (const file of entries) {
    const inPath = path.join(srcDir, file);
    const outPath = path.join(srcDir, file.replace(/\.png$/i, ".webp"));
    const stat = fs.statSync(inPath);
    totalPngBytes += stat.size;

    const quality = smallIcons.has(file) ? 90 : 82;
    await sharp(inPath)
      .webp({ quality, effort: 6, alphaQuality: 90 })
      .toFile(outPath);

    totalWebpBytes += fs.statSync(outPath).size;
  }

  for (const variant of responsiveVariants) {
    const inPath = path.join(srcDir, variant.file);
    const outPath = path.join(srcDir, variant.out);
    if (!fs.existsSync(inPath)) continue;
    await sharp(inPath)
      .resize({ width: variant.width, withoutEnlargement: true })
      .webp({ quality: variant.quality, effort: 6, alphaQuality: 90 })
      .toFile(outPath);
    totalWebpBytes += fs.statSync(outPath).size;
  }

  console.log(
    `Converted ${entries.length} PNGs (+ ${responsiveVariants.length} responsive variants): ` +
      `${(totalPngBytes / 1024).toFixed(1)} KB PNG -> ${(totalWebpBytes / 1024).toFixed(1)} KB WebP`
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
