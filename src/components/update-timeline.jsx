import { Link } from "react-router-dom";

const monthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});

function formatDate(date) {
  const [year, month] = date.split("-");
  if (!month) return year;

  return `${monthFormatter.format(Date.UTC(Number(year), Number(month) - 1))} ${year}`;
}

function UpdateDescription({ description }) {
  if (typeof description === "string") return description;

  return description.map((part) => {
    if (typeof part === "string") return part;

    const { href, label } = part;
    return href.startsWith("/") ? (
      <Link className="underline" key={href} to={href}>{label}</Link>
    ) : (
      <a className="underline" key={href} href={href} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  });
}

export function UpdateTimeline({ items, compact = false }) {
  return (
    <ol className={compact ? "space-y-2.5" : "space-y-5"}>
      {items.map(({ date, title, summary, description }) => (
        <li
          key={`${date}-${title}`}
          className="grid items-baseline gap-x-4 gap-y-0.5 sm:grid-cols-[7rem_minmax(0,1fr)]"
        >
          <time dateTime={date} className="text-sm text-muted-foreground">
            {formatDate(date)}
          </time>
          {compact ? (
            <p>{summary}</p>
          ) : (
            <div className="max-w-[68ch]">
              <h3 className="text-base font-medium [font-family:inherit]">{title}</h3>
              <p className="mt-1 leading-relaxed">
                <UpdateDescription description={description} />
              </p>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
