// Makes the root build portable: "/_astro/…" → "./_astro/…" so dist/index.html also opens from disk.
// Builds with --base /name/ (GitHub Pages) keep their prefixed paths untouched.
import fs from "node:fs";
import path from "node:path";
const dist = path.resolve(process.argv[2] || "dist");
const html = path.join(dist, "index.html");
if (fs.existsSync(html)) {
  let s = fs.readFileSync(html, "utf8");
  s = s.replace(/(["'\s,(])\/(_astro\/|favicon\.png|apple-touch-icon\.png)/g, "$1./$2");
  fs.writeFileSync(html, s);
}
const astroDir = path.join(dist, "_astro");
if (fs.existsSync(astroDir)) for (const f of fs.readdirSync(astroDir).filter((x) => x.endsWith(".css"))) {
  const p = path.join(astroDir, f);
  fs.writeFileSync(p, fs.readFileSync(p, "utf8").replace(/url\(\/_astro\//g, "url(./"));
}
