/* eslint-disable @typescript-eslint/no-require-imports -- standalone CommonJS Node script, not part of the app bundle */
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "public", "images");

async function toJpeg(relPath, { width, quality = 82 } = {}) {
  const oldPath = path.join(ROOT, relPath);
  const newRelPath = relPath.replace(/\.(png|jpg|jpeg)$/i, ".jpg");
  const newPath = path.join(ROOT, newRelPath);

  const before = fs.statSync(oldPath).size;
  let pipeline = sharp(oldPath).rotate(); // auto-orient from EXIF before the tag is stripped on encode
  if (width) pipeline = pipeline.resize({ width, withoutEnlargement: true });
  const buffer = await pipeline.jpeg({ quality, mozjpeg: true }).toBuffer();

  fs.writeFileSync(newPath, buffer);
  if (newPath !== oldPath) fs.unlinkSync(oldPath);

  const after = buffer.length;
  console.log(
    `${relPath} -> ${newRelPath}  ${Math.round(before / 1024)}KB -> ${Math.round(after / 1024)}KB`
  );
  if (newRelPath !== relPath) {
    console.log(`  update code references: /images/${relPath} -> /images/${newRelPath}`);
  }
  return newRelPath;
}

async function toPngPalette(relPath, { width, quality = 85 } = {}) {
  const filePath = path.join(ROOT, relPath);
  const before = fs.statSync(filePath).size;

  let pipeline = sharp(filePath).rotate(); // auto-orient from EXIF before the tag is stripped on encode
  if (width) pipeline = pipeline.resize({ width, withoutEnlargement: true });
  const buffer = await pipeline
    .png({ compressionLevel: 9, palette: true, quality })
    .toBuffer();

  fs.writeFileSync(filePath, buffer);
  const after = buffer.length;
  console.log(`${relPath}  ${Math.round(before / 1024)}KB -> ${Math.round(after / 1024)}KB`);
}

// Directories of photos (no alpha needed) converted to JPEG at their actual display size.
const JPEG_DIRS = [
  { dir: "forefather", width: 480, quality: 82 }, // portraits, shown at max 160px
  { dir: "books", width: 480, quality: 82 }, // book covers, shown at max 128px
];

// Individual photos converted to JPEG.
const JPEG_FILES = [
  { rel: "contact/parking_internal_route.png", quality: 85 }, // full-screen zoom
  { rel: "contact/parking_internal_entrance.png", quality: 85 }, // full-screen zoom
  { rel: "contact/entrance_1.jpg", width: 900, quality: 80 },
  { rel: "contact/entrance_2.jpg", width: 900, quality: 80 },
  { rel: "contact/entrance_3.jpg", width: 900, quality: 80 },
  { rel: "5-solas.png", width: 1600, quality: 85 }, // background image
  { rel: "pastor-profile.png", width: 800, quality: 85 },
];

// Directories of transparent icons re-encoded as palette PNG at their actual display size.
const PNG_DIRS = [
  { dir: "bookstores", width: 320 }, // shown at max 128px
];

// Individual transparent images re-encoded as palette PNG.
const PNG_FILES = [
  { rel: "church-logo-img.png", width: 320 }, // shown at ~36px height
  { rel: "contact/parking_external.png", quality: 90 }, // full-screen zoom
];

async function main() {
  for (const { dir, ...opts } of JPEG_DIRS) {
    for (const file of fs.readdirSync(path.join(ROOT, dir))) {
      await toJpeg(`${dir}/${file}`, opts);
    }
  }

  for (const { rel, ...opts } of JPEG_FILES) {
    await toJpeg(rel, opts);
  }

  for (const { dir, ...opts } of PNG_DIRS) {
    for (const file of fs.readdirSync(path.join(ROOT, dir))) {
      await toPngPalette(`${dir}/${file}`, opts);
    }
  }

  for (const { rel, ...opts } of PNG_FILES) {
    await toPngPalette(rel, opts);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
