const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const output = path.join(root, "public");
const htmlFiles = fs.readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
  .map((entry) => entry.name);
const staticFiles = ["styles.css", "site.js", "jasiri-dada-logo.png"];

fs.mkdirSync(output, { recursive: true });

for (const file of [...htmlFiles, ...staticFiles]) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}

fs.cpSync(
  path.join(root, "illustrations"),
  path.join(output, "illustrations"),
  { recursive: true },
);

console.log(`Built ${htmlFiles.length} pages and static assets into public/.`);
