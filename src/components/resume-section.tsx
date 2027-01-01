import type { ReactNode } from "react";
import type { Section } from "@/lib/resume";

interface EntryProps {
  name: string;
  url?: string;
  aside?: string;
  subtitle: ReactNode;
  start: string;
  end?: string;
  highlights?: string[];
}

/** A two-line heading, left and right aligned, with optional bullets below. */
function Entry({
  name,
  url,
  aside,
  subtitle,
  start,
  end,
  highlights = [],
}: EntryProps) {
  return (
    <article className="entry">
      <div className="entry-head">
        <h3 className="entry-name">{url ? <a href={url}>{name}</a> : name}</h3>
        {aside && <p className="entry-aside">{aside}</p>}
        <p className="entry-subtitle">{subtitle}</p>
        <p className="entry-dates">{end ? `${start} - ${end}` : start}</p>
      </div>
      {highlights.length > 0 && (
        <ul className="bullets">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

export function ResumeSection({ section }: { section: Section }) {
  return (
    <section className="section">
      <h2 className="section-heading">{section.heading}</h2>

      {section.text && <p>{section.text}</p>}

      {section.experience.map((job) => (
        <Entry
          key={`${job.company} ${job.title} ${job.start}`}
          name={job.company}
          url={job.url}
          aside={job.location}
          subtitle={
            job.titleSmallCaps ? (
              <span className="small-caps">{job.title}</span>
            ) : (
              job.title
            )
          }
          start={job.start}
          end={job.end}
          highlights={job.highlights}
        />
      ))}

      {section.education.map((school) => (
        <Entry
          key={`${school.school} ${school.degree} ${school.start}`}
          name={school.school}
          url={school.url}
          aside={school.degree}
          subtitle={<em>{school.field}</em>}
          start={school.start}
          end={school.end}
        />
      ))}

      {section.list.length > 0 && (
        <ul className="bullets">
          {section.list.map(({ label, text }) => (
            <li key={`${label} ${text}`}>
              {label && <strong>{label}: </strong>}
              {text}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
