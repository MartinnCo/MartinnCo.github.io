import { defineCollection, reference, type SchemaContext } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import {
  BRAND_ICONS,
  HEX_ICONS,
  type BrandIconName,
  type HexIconName,
} from "./lib/icons";

const optionalUrl = z.url().or(z.literal(""));
const brandIcon = z.enum(
  Object.keys(BRAND_ICONS) as [BrandIconName, ...BrandIconName[]],
);
const hexIcon = z.enum(
  Object.keys(HEX_ICONS) as [HexIconName, ...HexIconName[]],
);
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);
const exactlyOne = (...values: unknown[]) =>
  values.filter((value) => value !== undefined).length === 1;

// Key figures near the top of a detail page.
const glance = z
  .array(z.object({ value: z.string(), label: z.string() }))
  .default([]);

// No cover means a placeholder is shown.
// coverDark, when set, replaces cover in the dark theme.
const cardFields = (image: SchemaContext["image"]) => ({
  cover: image().optional(),
  coverDark: image().optional(),
  coverAlt: z.string().optional(),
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
      title: z.string(),
      summary: z.string(),
      role: z.string(),
      period: z.string(),
      client: z.string(),
      // Home page card: company, short role, one line and the company's logo.
      card: z.object({
        company: z.string(),
        role: z.string(),
        line: z.string(),
        logo: image(),
      }),
      stack: z.array(z.string()),
      glance,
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
      // Home page card: short title and label.
      card: z.object({ title: z.string(), label: z.string() }),
      status: z.enum(["In progress", "Completed"]).optional(),
      stage: z.string().optional(),
      period: z.string(),
      // YYYY-MM, for sorting newest first; no end means ongoing.
      start: month,
      end: month.optional(),
      // The job it was part of; personal projects have none.
      employer: reference("experience").optional(),
      glance,
      context: z.string().optional(),
      stack: z.array(z.string()),
      repo: optionalUrl,
      diagrams: z.array(figure(image)).optional(),
      results: z
        .object({
          heading: z.string().default("Results"),
          points: z.array(z.string()),
          statsTitle: z.string(),
          stats: z.array(z.object({ value: z.string(), label: z.string() })),
          note: z.string(),
        })
        .optional(),
      gallery: z.array(figure(image)).optional(),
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

const resume = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/resume" }),
  schema: z.object({
    title: z.string(),
    updated: z.string(),
  }),
});

const certifications = defineCollection({
  loader: file("./src/content/certifications/certifications.yaml"),
  schema: ({ image }) =>
    z
      .object({
        name: z.string(),
        issuer: z.string(),
        icon: brandIcon.optional(),
        // Badge or logo file from the issuer.
        logo: image().optional(),
        // Short text tile for issuers without a logo here.
        mark: z.string().max(3).optional(),
        year: z.number().int().optional(),
        credentialUrl: z.url().optional(),
        order: z.number().int(),
      })
      .refine((c) => exactlyOne(c.icon, c.logo, c.mark), {
        message: "A certification needs exactly one of icon, logo or mark",
      }),
});

// One string per row; *stars* mark accented words.
const titleLines = z.array(z.string()).min(1);

const site = defineCollection({
  loader: file("./src/content/site/profile.yaml"),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    eyebrow: z.string(),
    headline: titleLines,
    intro: z.string(),
    availability: z.string(),
    stats: z.array(
      z
        .object({
          icon: hexIcon,
          count: z.number().int().nonnegative().optional(),
          suffix: z.string().optional(),
          // Counted at build time.
          countOf: z
            .enum(["companies", "projects", "certifications"])
            .optional(),
          text: z.string().optional(),
          label: z.string(),
        })
        .refine((s) => exactlyOne(s.count, s.countOf, s.text), {
          message: "A stat needs exactly one of count, countOf or text",
        }),
    ),
    about: z.object({
      alias: z.string(),
      title: titleLines,
      bio: z.string(),
      principles: z.array(
        z.object({ icon: hexIcon, title: z.string(), text: z.string() }),
      ),
    }),
    services: z.array(
      z.object({ title: z.string(), text: z.string(), href: z.string() }),
    ),
    skills: z.array(
      z.object({
        group: z.string(),
        // A project that shows these tools in use.
        example: z.object({ label: z.string(), href: z.string() }),
        items: z.array(
          z
            .object({
              name: z.string(),
              icon: brandIcon.optional(),
              mark: z.string().optional(),
            })
            .refine((i) => exactlyOne(i.icon, i.mark), {
              message: "A skill needs exactly one of icon or mark",
            }),
        ),
      }),
    ),
    process: z.array(z.object({ title: z.string(), text: z.string() })),
    contact: z.object({
      eyebrow: z.string(),
      title: titleLines,
      line: z.string(),
    }),
    tagline: z.string(),
    email: z.email(),
    linkedin: z.url(),
    github: z.url(),
    // A PDF in public/.
    cv: z.string().startsWith("/"),
  }),
});

export const collections = {
  experience,
  projects,
  learning,
  resume,
  certifications,
  site,
};
