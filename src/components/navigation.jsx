import { NavLink } from "react-router-dom";
import { ThemeToggle } from "@/components/theme-toggle";
import { pageLinks } from "@/data/siteContent";

export function Navigation() {
  return (
    <nav
      aria-label="Primary"
      className="sticky top-0 z-50 border-b border-border bg-background"
    >
      <div className="site-container flex flex-wrap items-center gap-x-4 py-2 sm:gap-x-5">
        <NavLink
          to="/"
          end
          className="editorial-heading w-full py-1 text-xl text-foreground sm:w-auto"
        >
          Harshil Shah
        </NavLink>
        <ul className="mr-auto flex flex-wrap items-center gap-x-4 text-sm sm:mr-0 sm:ml-auto sm:gap-x-5">
          {pageLinks.map(({ label, href }) => (
            <li key={href}>
              <NavLink
                to={href}
                className={({ isActive }) =>
                  `inline-block py-2 ${isActive ? "text-primary underline" : "text-foreground"}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </div>
    </nav>
  );
}
