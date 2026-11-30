import { Link } from "react-router-dom";
import { pageLinks, profileLinks } from "@/data/siteContent";

const footerLinks = [
  { label: "Home", href: "/" },
  ...pageLinks,
  { label: "Writing", href: "/#writing" },
];

export function Footer() {
  return (
    <footer className="border-t border-border text-sm">
      <div className="site-container space-y-4 py-6 sm:py-8">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLinks.map(({ href, label }) => (
              <li key={href}><Link to={href} className="underline">{label}</Link></li>
            ))}
          </ul>
        </nav>
        <ul aria-label="Profiles" className="flex flex-wrap gap-x-5 gap-y-2">
          {profileLinks.slice(0, 4).map(({ href, label }) => (
            <li key={href}><a href={href} className="underline">{label}</a></li>
          ))}
        </ul>
        <p className="text-muted-foreground">© {new Date().getFullYear()} Harshil Shah</p>
      </div>
    </footer>
  );
}
