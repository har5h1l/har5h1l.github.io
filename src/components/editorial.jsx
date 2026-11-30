import { Link } from "react-router-dom";

export function PageHeading({ title, description }) {
  return (
    <header className="max-w-[68ch] pb-8 sm:pb-10">
      <h1 className="editorial-heading text-[2.375rem] sm:text-[2.75rem]">{title}</h1>
      {description && (
        <p className="mt-4 text-base leading-relaxed sm:text-lg">{description}</p>
      )}
    </header>
  );
}

export function ResourceLinks({ links }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {links.map(({ href, label }) => (
        <li key={href}>
          {href.startsWith("/") ? (
            <Link className="underline" to={href}>{label}</Link>
          ) : (
            <a className="underline" href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
