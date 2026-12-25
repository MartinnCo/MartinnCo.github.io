import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

const htmlComment = /<!--[\s\S]*?-->\s*/g;

/** @param {string} dir @param {string} ext */
const filesIn = async (dir, ext) =>
  (await readdir(dir, { recursive: true }))
    .filter((/** @type {string} */ f) => f.endsWith(ext))
    .map((/** @type {string} */ f) => join(dir, f));

/**
 * The repo is public: drafting notes belong in .private/, never in Markdown
 * comments. Fail the build if one turns up in src/content, and strip any
 * comment from the built pages as a second line of defence.
 * @type {import("astro").AstroIntegration}
 */
const noHtmlComments = {
  name: "no-html-comments",
  hooks: {
    "astro:build:start": async () => {
      const content = fileURLToPath(new URL("./src/content", import.meta.url));
      for (const path of await filesIn(content, ".md")) {
        if ((await readFile(path, "utf8")).includes("<!--"))
          throw new Error(`HTML comment in ${path}: move it to .private/`);
      }
    },
    "astro:build:done": async ({ dir }) => {
      for (const path of await filesIn(fileURLToPath(dir), ".html")) {
        const html = await readFile(path, "utf8");
        const clean = html.replace(htmlComment, "");
        if (clean !== html) await writeFile(path, clean);
      }
    },
  },
};

export default defineConfig({
  site: "https://martinnco.github.io",
  integrations: [noHtmlComments],
  redirects: {
    "/projects/hanoi-geolakehouse": "/projects/auckland-geolakehouse",
  },
});
