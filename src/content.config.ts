import { defineCollection, type SchemaContext } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { BRAND_ICONS, type BrandIconName } from "./lib/icons";

const optionalUrl = z.url().or(z.literal(""));

// Card fields shared by experience and projects; no cover means a placeholder is shown.
// coverDark, when set, replaces cover in the dark theme.
const cardFields = (image: SchemaContext["image"]) => ({
  cover: image().optional(),
  coverDark: image().optional(),
  coverAlt: z.string().optional(),
  demoUrl: z.url().optional(),
});

// A captioned image that opens full size; imageDark replaces it in the dark theme.
const figure = (image: SchemaContext["image"]) =>
  z.object({
    image: image(),
    imageDark: image().optional(),
    alt: z.string(),
    caption: z.string(),
  });

const experience = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/experience" }),
  schema: ({ image }) =>
    z.object({
      ...cardFields(image),
      title: z.string(),
      summary: z.string(),
      role: z.string(),
      period: z.string(),
      client: z.string(),
      stack: z.array(z.string()),
      featured: z.boolean(),
      order: z.number().int(),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      ...cardFields(image),
      title: z.string(),
      summary: z.string(),
      role: z.string().optional(),
      // Card label; "Personal project" when left out.
      kind: z.string().optional(),
      status: z.literal("In progress").optional(),
      stage: z.string().optional(),
      period: z.string(),
      context: z.string().optional(),
      stack: z.array(z.string()),
      repo: optionalUrl,
      diagram: figure(image).optional(),
      results: z
        .object({
          points: z.array(z.string()),
          statsTitle: z.string(),
          stats: z.array(z.object({ value: z.string(), label: z.string() })),
          note: z.string(),
        })
        .optional(),
      gallery: z.array(figure(image)).optional(),
      featured: z.boolean(),
      order: z.number().int(),
    }),
});

const learning = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/learning" }),
  schema: z.object({
    title: z.string(),
    type: z.string(),
    source: z.string(),
    url: optionalUrl,
    oneLine: z.string(),
    stack: z.array(z.string()),
    order: z.number().int(),
  }),
});

const certifications = defineCollection({
  loader: file("./src/content/certifications/certifications.yaml"),
  schema: z
    .object({
      name: z.string(),
      issuer: z.string(),
      icon: z
        .enum(Object.keys(BRAND_ICONS) as [BrandIconName, ...BrandIconName[]])
        .optional(),
      // Short text tile for issuers without a Simple Icons logo.
      mark: z.string().max(3).optional(),
      year: z.number().int().optional(),
      credentialUrl: z.url().optional(),
      order: z.number().int(),
    })
    .refine((c) => (c.icon === undefined) !== (c.mark === undefined), {
      message: "A certification needs exactly one of icon or mark",
    }),
});

const site = defineCollection({
  loader: file("./src/content/site/profile.yaml"),
  schema: z.object({
    name: z.string(),
    headline: z.string(),
    intro: z.string(),
    roles: z.array(z.string()).min(1),
    stats: z.array(
      z
        .object({
          count: z.number().int().nonnegative().optional(),
          suffix: z.string().optional(),
          // Counted at build time: "work" is every experience and project entry.
          countOf: z.enum(["work", "certifications"]).optional(),
          text: z.string().optional(),
          label: z.string(),
        })
        .refine(
          (s) =>
            [s.count, s.countOf, s.text].filter((v) => v !== undefined)
              .length === 1,
          { message: "A stat needs exactly one of count, countOf or text" },
        ),
    ),
    about: z.object({ bio: z.string(), plan: z.string() }),
    contactTitle: z.string(),
    contactLine: z.string(),
    tagline: z.string(),
    email: z.email(),
    linkedin: z.url(),
    github: z.url(),
  }),
});

export const collections = {
  experience,
  projects,
  learning,
  certifications,
  site,
};
