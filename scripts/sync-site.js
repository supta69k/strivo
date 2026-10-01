// Copies src/ into docs/ for GitHub Pages (branch-based deploy).
// Run after any change:  npm run sync:site
const fs = require("fs");
const path = require("path");

const srcDir = path.join(__dirname, "..", "src");
const outDir = path.join(__dirname, "..", "docs");

fs.rmSync(outDir, { recursive: true, force: true });
fs.cpSync(srcDir, outDir, { recursive: true });
console.log("Copied src/ -> docs/ (ready to commit & push)");
