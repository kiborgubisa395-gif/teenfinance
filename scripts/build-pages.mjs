import { spawnSync } from "node:child_process";
import { cp, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const [username, repository] = process.argv.slice(2);
if (!username || !repository || !/^[a-zA-Z0-9-]+$/.test(username) || !/^[a-zA-Z0-9_.-]+$/.test(repository) || repository === "." || repository === "..") {
  console.error("Usage: npm run build:pages -- GITHUB_USERNAME REPOSITORY");
  process.exit(1);
}
const basePath = repository.toLowerCase() === (username + ".github.io").toLowerCase() ? "" : "/" + repository;
const siteUrl = "https://" + username + ".github.io" + basePath;
const routes = ["/", "/finance/", "/academy/", "/explore/", "/explore/lessons/", "/explore/challenges/", "/about/"];
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  routes.map(route => '<url><loc>' + siteUrl + route + '</loc></url>').join("") + '</urlset>';
await writeFile(path.resolve("public/sitemap.xml"), sitemap);
const result = spawnSync(process.execPath, [path.resolve("node_modules/next/dist/bin/next"), "build", "--webpack"], {
  stdio: "inherit",
  env: { ...process.env, PAGES_EXPORT: "true", PAGES_BASE_PATH: basePath, NEXT_PUBLIC_SITE_URL: siteUrl },
});
if (result.status !== 0) process.exit(result.status || 1);
// Remove only retired generated routes before copying the new export.
for (const route of ["career", "universities", "tech"]) {
  await rm(path.join("docs", route), { recursive: true, force: true });
}
await cp(path.resolve("out"), path.resolve("docs"), { recursive: true });
await writeFile(path.resolve("docs/.nojekyll"), "");
console.log("Pages files prepared in docs/. Expected address: " + siteUrl);

