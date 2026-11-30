import { PageHeading } from "@/components/editorial";
import { Seo } from "@/components/seo";
import { UpdateTimeline } from "@/components/update-timeline";
import { updates } from "@/data/updates";

const updatesByYear = new Map();
for (const update of updates) {
  const year = update.date.slice(0, 4);
  if (!updatesByYear.has(year)) updatesByYear.set(year, []);
  updatesByYear.get(year).push(update);
}

export default function Updates() {
  return (
    <div className="pb-12 sm:pb-16">
      <Seo
        title="Updates | Harshil Shah"
        description="Research, publication, presentation, academic, and project milestones from Harshil Shah."
      />
      <PageHeading title="Updates" />

      {[...updatesByYear].map(([year, items]) => (
        <section
          key={year}
          aria-labelledby={`updates-${year}`}
          className="border-t border-border py-6 first-of-type:border-t-0 first-of-type:pt-0 sm:py-8"
        >
          <h2 id={`updates-${year}`} className="editorial-heading mb-4 text-[1.75rem]">{year}</h2>
          <UpdateTimeline items={items} />
        </section>
      ))}
    </div>
  );
}
