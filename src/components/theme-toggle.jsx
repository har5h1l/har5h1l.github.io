import { useLayoutEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const storageKey = "harshil-theme";

function readDarkPreference() {
  try {
    return window.localStorage.getItem(storageKey) === "dark";
  } catch {
    return false;
  }
}

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(readDarkPreference);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  function toggleTheme() {
    const nextIsDark = !isDark;
    setIsDark(nextIsDark);
    try {
      window.localStorage.setItem(storageKey, nextIsDark ? "dark" : "light");
    } catch {
      // The toggle still works for this visit when storage is unavailable.
    }
  }

  const label = isDark ? "Switch to light theme" : "Switch to dark theme";
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="inline-flex size-9 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
    >
      <Icon aria-hidden="true" size={17} strokeWidth={1.65} />
    </button>
  );
}
