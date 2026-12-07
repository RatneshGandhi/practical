#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const args = process.argv.slice(2);
const templatesDir = path.join(__dirname, "..", "templates");
const currentDir = process.cwd();

function copyDirSync(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true });
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);

    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

if (args.includes("--help") || args.includes("-h")) {
  console.log(`
Usage:
  npx kirmada          Copy all practicals (Q1-Q16) into ./practical
  npx kirmada <Q1-Q16> Copy a single question folder (e.g., npx kirmada Q9)
  npx kirmada --list   List available question folders
  npx kirmada --help   Show this help message
`);
  process.exit(0);
}

if (args.includes("--list") || args.includes("-l")) {
  const items = fs
    .readdirSync(templatesDir)
    .filter((name) => /^Q\d+$/i.test(name))
    .sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));
  console.log("Available practicals:", items.join(", "));
  process.exit(0);
}

const rawTarget = args[0];

if (rawTarget) {
  const target = rawTarget.toUpperCase();
  const src = path.join(templatesDir, target);
  const dest = path.join(currentDir, target);

  if (!fs.existsSync(src)) {
    console.error(
      `Error: "${rawTarget}" not found. Use Q1 through Q16 (or run "npx kirmada --list").`
    );
    process.exit(1);
  }

  if (fs.existsSync(dest)) {
    console.error(
      `Error: "${dest}" already exists. Remove it or run from another directory.`
    );
    process.exit(1);
  }

  copyDirSync(src, dest);
  console.log(`Copied ${target} into ${dest}`);
  console.log(`Next: cd ${target} and check START.md for run commands.`);
} else {
  const dest = path.join(currentDir, "practical");

  if (fs.existsSync(dest)) {
    console.error(
      `Error: "${dest}" already exists. Remove it or run from another directory.`
    );
    process.exit(1);
  }

  copyDirSync(templatesDir, dest);
  console.log(`Copied all practicals (Q1-Q16) into ${dest}`);
  console.log(`Next: cd practical and open README.md or any Q folder's START.md.`);
}
