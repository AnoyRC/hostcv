import { z } from "zod";
import data from "@/data/resume.json";

// Every object is strict, so a misspelled key in resume.json stops the build
// with a message instead of silently dropping content from the page.

const text = z.string().trim().min(1);
const url = z.url({ protocol: /^https?$/ });

const jobSchema = z.strictObject({
  company: text,
  url: url.optional(),
  location: text.optional(),
  title: text,
  titleSmallCaps: z.boolean().default(false),
  start: text,
  end: text.optional(),
  highlights: z.array(text).default([]),
});

const schoolSchema = z.strictObject({
  school: text,
  url: url.optional(),
  degree: text,
  field: text,
  start: text,
  end: text,
});

const listItemSchema = z.strictObject({
  label: text.optional(),
  text,
});

const sectionSchema = z.strictObject({
  heading: text,
  text: z.string().trim().default(""),
  experience: z.array(jobSchema).default([]),
  education: z.array(schoolSchema).default([]),
  list: z.array(listItemSchema).default([]),
});

const resumeSchema = z.strictObject({
  name: text,
  title: text,
  siteUrl: url.optional(),
  contact: z.strictObject({
    location: text.optional(),
    email: z.email().optional(),
    phone: text.optional(),
    links: z.array(z.strictObject({ label: text, url })).default([]),
  }),
  sections: z.array(sectionSchema),
});

export type Section = z.infer<typeof sectionSchema>;

export interface ContactLink {
  label: string;
  text: string;
  href: string;
}

function parseResume() {
  const result = resumeSchema.safeParse(data);
  if (!result.success) {
    throw new Error(
      `src/data/resume.json is invalid:\n${z.prettifyError(result.error)}`
    );
  }
  return result.data;
}

export const resume = parseResume();

/** Sections that have something to show. Empty ones are left off the page. */
export const sections = resume.sections.filter(
  ({ text, experience, education, list }) =>
    text || experience.length || education.length || list.length
);

export const contactLinks: ContactLink[] = [
  ...(resume.contact.email
    ? [
        {
          label: "Email",
          text: resume.contact.email,
          href: `mailto:${resume.contact.email}`,
        },
      ]
    : []),
  ...(resume.contact.phone
    ? [
        {
          label: "Phone",
          text: resume.contact.phone,
          href: `tel:${resume.contact.phone.replace(/[^\d+]/g, "")}`,
        },
      ]
    : []),
  ...resume.contact.links.map(({ label, url }) => ({
    label,
    text: label,
    href: url,
  })),
];

export const pageTitle = `${resume.name} - ${resume.title}`;

export const pageDescription =
  sections.find(({ text }) => text)?.text ?? pageTitle;

export function getStructuredData() {
  const jobs = sections.flatMap(({ experience }) => experience);
  const schools = sections.flatMap(({ education }) => education);

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: resume.name,
      jobTitle: resume.title,
      description: pageDescription,
      url: resume.siteUrl,
      sameAs: resume.contact.links.map(({ url }) => url),
      worksFor: jobs
        .filter(({ end }) => end?.toLowerCase() === "present")
        .map(({ company, url }) => ({
          "@type": "Organization",
          name: company,
          url,
        })),
      alumniOf: schools.map(({ school, url }) => ({
        "@type": "EducationalOrganization",
        name: school,
        url,
      })),
    },
  };
}
