import { readdir, readFile, writeFile } from "node:fs/promises";

// Use the actual static export so the sitemap reflects the same Sanity
// snapshot and robots directives as the pages served by Netlify.
const file = "out/sitemap.xml";
const template = await readFile(file, "utf8");
const entries = await readdir("out/work", { withFileTypes: true });
const projects = [];
for (const entry of entries) {
  if (!entry.isDirectory()) continue;
  const html = await readFile("out/work/" + entry.name + "/index.html", "utf8")
    .catch(error => {
      if (error.code === "ENOENT") return null;
      throw error;
    });
  if (!html) continue;
  const meta = html.split(/<\/head>/i)[0].match(/<meta\b[^>]*>/gi) ?? [];
  if (meta.some(tag => /\bname=["'](?:robots|googlebot)["']/i.test(tag)
      && /\bcontent=["'][^"']*\b(?:noindex|none)\b/i.test(tag))) continue;
  const slug = encodeURIComponent(decodeURIComponent(entry.name));
  projects.push("<url>\n<loc>https://smithanddevil.com/work/" + slug + "/</loc>\n</url>");
}

if (!projects.length || !template.includes("</urlset>")) {
  throw new Error("Missing case studies or invalid sitemap template");
}
// Keep the Work landing page and every non-project URL.
const base = template.replace(/<url>\s*<loc>https:\/\/smithanddevil\.com\/work\/[^/<]+\/?<\/loc>[\s\S]*?<\/url>\s*/g, "");
await writeFile(file, base.replace("</urlset>", () => projects.sort().join("\n") + "\n</urlset>"));
console.log("Sitemap includes " + projects.length + " case studies");
