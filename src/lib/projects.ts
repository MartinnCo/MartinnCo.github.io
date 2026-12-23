import type { CollectionEntry } from "astro:content";

/** In-progress projects with a repo point to GitHub; the rest get a detail page. */
export const hasDetailPage = (project: CollectionEntry<"projects">) =>
  !project.data.status || !project.data.repo;
