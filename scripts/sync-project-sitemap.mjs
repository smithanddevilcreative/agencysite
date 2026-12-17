import { readdir, readFile, writeFile } from "node:fs/promises";

// Use the actual static export so the sitemap reflects the same Sanity
// snapshot and robots directives as the pages served by Netlify.
const file = "out/sitemap.xml";
const template = await readFile(file, "utf8");
async function routes(section) {
const entries = await readdir("out/" + section, { withFileTypes: true }).catch(error => { if (error.code === "ENOENT") return []; throw error; });
const projects = [];
for (const entry of entries) {
  if (!entry.isDirectory()) continue;
  const html = await readFile("out/" + section + "/" + entry.name + "/index.html", "utf8")
    .catch(error => {
      if (error.code === "ENOENT") return null;
      throw error;
    });
  if (!html) continue;
  const meta = html.split(/<\/head>/i)[0].match(/<meta\b[^>]*>/gi) ?? [];
  if (meta.some(tag => /\bname=["'](?:robots|googlebot)["']/i.test(tag)
      && /\bcontent=["'][^"']*\b(?:noindex|none)\b/i.test(tag))) continue;
  const slug = encodeURIComponent(decodeURIComponent(entry.name));
  projects.push("<url>\n<loc>https://smithanddevil.com/" + section + "/" + slug + "/</loc>\n</url>");
}

return projects;
}
const projects = await routes("work");
const expertise = await routes("expertise");
if (!projects.length || !template.includes("</urlset>")) {
  throw new Error("Missing case studies or invalid sitemap template");
}
// Keep the Work landing page and every non-project URL.
const base = template.replace(/<url>\s*<loc>https:\/\/smithanddevil\.com\/(?:work|expertise)\/[^/<]+\/?<\/loc>[\s\S]*?<\/url>\s*/g, "");
await writeFile(file, base.replace("</urlset>", () => projects.concat(expertise).sort().join("\n") + "\n</urlset>"));
console.log("Sitemap includes " + projects.length + " case studies");
