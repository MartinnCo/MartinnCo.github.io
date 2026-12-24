export interface PageSection {
  id: string;
  label: string;
}

/** Sections of the home page, in page order. */
export const SECTIONS: PageSection[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const NAV = SECTIONS.map(({ id, label }) => ({
  href: `/#${id}`,
  label,
}));

/** Main headings of a Markdown page. "Key decision: why Python" becomes "Key decision". */
export const toSections = (
  headings: { depth: number; slug: string; text: string }[],
): PageSection[] =>
  headings
    .filter(({ depth }) => depth === 2)
    .map(({ slug, text }) => ({ id: slug, label: text.split(":")[0] }));
