export interface PageSection {
  id: string;
  label: string;
}

/** Sections of the home page, in page order. */
export const SECTIONS: PageSection[] = [
  { id: "about", label: "About" },
  { id: "services", label: "What I do" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "process", label: "Process" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

/** The header has room for six; the section menu lists them all. */
const NOT_IN_NAV = ["services", "certifications"];

export const NAV = SECTIONS.filter(({ id }) => !NOT_IN_NAV.includes(id)).map(
  ({ id, label }) => ({ href: `/#${id}`, label }),
);

/** Main headings of a Markdown page, cut to a menu label: "2. Data lakehouse, public body" becomes "Data lakehouse". */
export const toSections = (
  headings: { depth: number; slug: string; text: string }[],
): PageSection[] =>
  headings
    .filter(({ depth }) => depth === 2)
    .map(({ slug, text }) => ({
      id: slug,
      label: text
        .replace(/^\d+\. /, "")
        .split(/[:,(]/)[0]
        .trim(),
    }));
