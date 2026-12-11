// build.js – ellenőrzi a src/index.html-t, és a dist/ mappába másolja
const fs = require("fs");

const html = fs.readFileSync("src/index.html", "utf8");

// minőségi kapu: ha hiányzik a címsor, a build bukjon el
if (!html.includes("<h1>")) {
  console.error("HIBA: az index.html-ből hiányzik a <h1> címsor");
  process.exit(1);
}

fs.rmSync("dist", { recursive: true, force: true });
fs.mkdirSync("dist");
fs.writeFileSync("dist/index.html", html);
console.log("Build kész: dist/index.html");