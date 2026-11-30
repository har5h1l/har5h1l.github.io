import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { publicationSections } from "@/data/publications";
import Updates from "./Updates";

describe("Updates", () => {
  it("groups news by year and links the symposium talks to their own citations", () => {
    render(<MemoryRouter><Updates /></MemoryRouter>);

    expect(screen.getByRole("heading", { level: 1, name: "Updates" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent))
      .toEqual(["2026", "2025"]);
    const currentYear = screen.getByRole("region", { name: "2026" });
    const talks = publicationSections.find(({ id }) => id === "presentations").items.slice(0, 2);
    for (const talk of talks) {
      expect(within(currentYear).getByRole("link", { name: talk.title }))
        .toHaveAttribute("href", `/publications#${talk.id}`);
    }
  });
});
