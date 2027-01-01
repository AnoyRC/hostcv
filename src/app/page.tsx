import { Fragment } from "react";
import { CommandMenu } from "@/components/command-menu";
import { ResumeSection } from "@/components/resume-section";
import {
  contactLinks,
  getStructuredData,
  resume,
  sections,
} from "@/lib/resume";

export default function ResumePage() {
  const contactItems = [
    ...(resume.contact.location
      ? [{ key: "location", node: resume.contact.location }]
      : []),
    ...contactLinks.map(({ href, text }) => ({
      key: href,
      node: <a href={href}>{text}</a>,
    })),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        // "<" is escaped so no text in resume.json can close the script tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getStructuredData()).replace(/</g, "\\u003c"),
        }}
      />

      <main className="sheet">
        <header className="header">
          <h1 className="name">{resume.name}</h1>
          <p className="title">{resume.title}</p>
          <p className="contact">
            {contactItems.map(({ key, node }, index) => (
              <Fragment key={key}>
                <span className="contact-item">
                  {node}
                  {index < contactItems.length - 1 && " •"}
                </span>{" "}
              </Fragment>
            ))}
          </p>
        </header>

        {sections.map((section) => (
          <ResumeSection key={section.heading} section={section} />
        ))}
      </main>

      <CommandMenu links={contactLinks} />
    </>
  );
}
