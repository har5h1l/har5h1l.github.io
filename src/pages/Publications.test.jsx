import { cleanup, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import Publications from "./Publications";

afterEach(cleanup);

describe("Publications", () => {
  it("groups citation entries by output type and preserves research links", () => {
    render(
      <MemoryRouter>
        <Publications />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { level: 1, name: "Publications" })).toBeInTheDocument();

    const papers = screen.getByRole("region", { name: "Papers" });
    const presentations = screen.getByRole("region", { name: "Presentations" });
    const fairs = screen.getByRole("region", { name: "Science Fairs" });
    expect(
      within(papers).getByText("International Workshop on Active Inference, 2026 (Paper + Spotlight + Poster)."),
    ).toBeInTheDocument();
    expect(within(fairs).getByText(/DroneSuite:/)).toBeInTheDocument();
    const recordingLinks = within(presentations).getAllByRole("link", { name: "Recording" });
    expect(recordingLinks.map((link) => link.getAttribute("href"))).toEqual([
      "https://www.youtube.com/watch?v=zlR3Q06OTZs",
      "https://www.youtube.com/watch?v=6dEU_PLd84U",
      "https://www.youtube.com/watch?v=1q40Jqk1HYs&t=36000s",
    ]);
    const autonomous = presentations.querySelector("#autonomous-intelligence");
    expect(within(autonomous).getByRole("link", { name: "Back to research area" })).toHaveAttribute(
      "href", "/research#autonomous-intelligence",
    );
    expect(papers.querySelector("#social-cognition")).toBeInTheDocument();
    expect(document.title).toBe("Publications | Harshil Shah");
  });
});
