import { PageHeading, ResourceLinks } from "@/components/editorial";
import { Seo } from "@/components/seo";
import { publicationSections } from "@/data/publications";

function Citation({ item }) {
  const links = item.researchArea
    ? [
        ...item.links,
        { href: `/research#${item.researchArea}`, label: "Back to research area" },
      ]
    : item.links;

  return (
    <li id={item.id ?? item.researchArea} className="scroll-mt-28">
      <p className="leading-relaxed">
        {item.authors && <>{item.authors}.{" "}</>}
        <cite className="font-medium not-italic">{item.title}.</cite>
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        {item.venue} ({item.type}).
      </p>
      <ResourceLinks links={links} />
    </li>
  );
}

export default function Publications() {
  return (
    <div className="pb-12 sm:pb-16">
      <Seo
        title="Publications | Harshil Shah"
        description="Papers, presentations, and science fair entries from Harshil Shah’s research."
        keywords="Harshil Shah publications, Active Inference papers, autonomous systems, social cognition"
      />
      <PageHeading title="Publications" />

      {publicationSections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="scroll-mt-28 border-t border-border py-7 sm:py-9"
        >
          <h2 id={`${section.id}-heading`} className="editorial-heading text-[1.75rem]">
            {section.title}
          </h2>
          <ul className="mt-5 max-w-[76ch] space-y-7">
            {section.items.map((item) => (
              <Citation key={`${item.title}-${item.venue}`} item={item} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
