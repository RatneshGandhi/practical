const fs = require("fs");
const path = require("path");

const repoRoot = path.join(__dirname, "..", "..");
const templatesDir = path.join(__dirname, "..", "templates");

const EXCLUDED_NAMES = new Set([
  "node_modules",
  "dist",
  ".env",
  ".git",
  "output.txt",
]);

if (fs.existsSync(templatesDir)) {
  fs.rmSync(templatesDir, { recursive: true, force: true });
}
fs.mkdirSync(templatesDir, { recursive: true });

for (let i = 1; i <= 16; i++) {
  const folderName = `Q${i}`;
  const src = path.join(repoRoot, folderName);
  const dest = path.join(templatesDir, folderName);

  fs.cpSync(src, dest, {
    recursive: true,
    filter: (srcPath) => !EXCLUDED_NAMES.has(path.basename(srcPath)),
  });
}

fs.copyFileSync(
  path.join(repoRoot, "README.md"),
  path.join(templatesDir, "README.md")
);

console.log("Synced Q1-Q16 and README.md into kirmada-cli/templates/");
