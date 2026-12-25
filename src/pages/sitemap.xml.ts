import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { hasDetailPage } from "../lib/projects";

/** Every built page; a few lines here instead of a sitemap dependency. */
export const GET: APIRoute = async ({ site }) => {
  const experience = await getCollection("experience");
  const projects = await getCollection("projects", hasDetailPage);
  const paths = [
    "/",
    "/resume/",
    ...experience.map((entry) => `/experience/${entry.id}/`),
    ...projects.map((entry) => `/projects/${entry.id}/`),
  ];
  const urls = paths
    .map((path) => `<url><loc>${new URL(path, site)}</loc></url>`)
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
