import { getCollection, type CollectionEntry } from "astro:content";

type Project = CollectionEntry<"projects">;

/** In-progress projects with a repo and no gallery point to GitHub; the rest get a detail page. */
export const hasDetailPage = (project: Project) =>
  project.data.status !== "In progress" ||
  !project.data.repo ||
  !!project.data.gallery;

/** Ongoing first, then by end month, then by start month. */
const newestFirst = (a: Project, b: Project) =>
  (b.data.end ?? "9999").localeCompare(a.data.end ?? "9999") ||
  b.data.start.localeCompare(a.data.start);

/** Every project, or those done in one job, newest first. */
export const getProjects = async (employer?: string) =>
  (
    await getCollection(
      "projects",
      ({ data }) => !employer || data.employer?.id === employer,
    )
  ).sort(newestFirst);
