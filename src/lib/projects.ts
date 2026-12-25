import type { CollectionEntry } from "astro:content";

/** In-progress projects with a repo and no gallery point to GitHub; the rest get a detail page. */
export const hasDetailPage = (project: CollectionEntry<"projects">) =>
  project.data.status !== "In progress" ||
  !project.data.repo ||
  !!project.data.gallery;
