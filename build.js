const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const output = path.join(root, "public");
const photos = [
  "WhatsApp Image 2026-12-12 at 8.20.13 PM (1).jpeg",
  "WhatsApp Image 2026-12-12 at 8.20.14 PM (1).jpeg",
  "WhatsApp Image 2026-12-12 at 8.20.15 PM (1).jpeg",
  "WhatsApp Image 2026-12-12 at 8.20.15 PM (2).jpeg",
  "WhatsApp Image 2026-12-12 at 8.20.16 PM (1).jpeg",
  "WhatsApp Image 2026-12-12 at 8.20.16 PM (2).jpeg",
  "WhatsApp Image 2026-12-12 at 8.20.16 PM (3).jpeg",
  "WhatsApp Image 2026-12-12 at 8.20.16 PM.jpeg",
];
const htmlFiles = fs.readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
  .map((entry) => entry.name);
const staticFiles = ["styles.css", "site.js", "jasiri-dada-logo.png", "sitemap.xml"];

fs.mkdirSync(output, { recursive: true });

for (const file of [...htmlFiles, ...staticFiles]) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}

fs.cpSync(
  path.join(root, "illustrations"),
  path.join(output, "illustrations"),
  { recursive: true },
);

const outputImages = path.join(output, "images");
fs.mkdirSync(outputImages, { recursive: true });

for (const photo of photos) {
  fs.copyFileSync(path.join(root, "images", photo), path.join(outputImages, photo));
}

console.log(`Built ${htmlFiles.length} pages and ${photos.length} approved photos into public/.`);
