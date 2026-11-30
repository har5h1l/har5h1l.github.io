import { ResourceLinks } from "@/components/editorial";
import { Seo } from "@/components/seo";
import { researchDomains, researchIntro } from "@/data/research";

function ResearchParagraphs({ paragraphs }) {
  return paragraphs.map((paragraph) => {
    if (typeof paragraph === "string") return <p key={paragraph}>{paragraph}</p>;

    return (
      <p key={paragraph[0]}>
        {paragraph.map((part) =>
          typeof part === "string"
            ? part
            : <strong key={part.emphasis}>{part.emphasis}</strong>,
        )}
      </p>
    );
  });
}

function ResearchEntryContent({ entry }) {
  return (
    <>
      {entry.subtitle && <p className="mt-1">{entry.subtitle}</p>}
      {entry.supportingTitle && (
        <p className="mt-1 text-sm text-muted-foreground">{entry.supportingTitle}</p>
      )}
      {entry.byline && <p className="mt-2 text-sm text-muted-foreground">{entry.byline}</p>}
      <p className="mt-3 leading-relaxed">{entry.description}</p>
      {entry.links?.length > 0 && <ResourceLinks links={entry.links} />}
    </>
  );
}

function ProjectDetails({ entries }) {
  return (
    <div className="mt-5 max-w-[72ch] border-b border-border">
      {entries.map((entry) => (
        <details key={entry.title} className="border-t border-border py-4">
          <summary className="editorial-heading cursor-pointer text-[1.375rem] text-primary underline">
            {entry.title}
          </summary>
          <ResearchEntryContent entry={entry} />
        </details>
      ))}
    </div>
  );
}

export default function Research() {
  return (
    <div className="pb-12 sm:pb-16">
      <Seo
        title="Research | Harshil Shah"
        description="Harshil Shah’s research on acting under uncertainty, social learning, thermodynamic computing, and biomedical machine learning."
        keywords="Harshil Shah research, Active Inference, autonomous intelligence, social learning, thermodynamic computing, biomedical AI"
      />

      <header className="max-w-[68ch] space-y-4 pb-8 text-base leading-relaxed sm:pb-10 sm:text-lg">
        <h1 className="editorial-heading text-[2.375rem] sm:text-[2.75rem]">Research</h1>
        <ResearchParagraphs paragraphs={researchIntro} />
      </header>

      {researchDomains.map((domain) => (
        <section
          key={domain.id}
          id={domain.id}
          aria-labelledby={`${domain.id}-heading`}
          className="scroll-mt-28 border-t border-border py-7 sm:py-9"
        >
          <h2 id={`${domain.id}-heading`} className="editorial-heading text-[1.75rem]">
            {domain.title}
          </h2>
          <div className="mt-4 max-w-[72ch] space-y-3 leading-relaxed">
            <ResearchParagraphs paragraphs={domain.overview} />
            {domain.highlights && (
              <ul className="list-disc space-y-2 pl-5">
                {domain.highlights.map(({ title, description }) => (
                  <li key={title}><strong>{title}:</strong> {description}</li>
                ))}
              </ul>
            )}
          </div>
          {domain.entries?.length > 0 && (
            <ProjectDetails entries={domain.entries} />
          )}
        </section>
      ))}
    </div>
  );
}
