import { cleanup, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import Home from "./Home";

afterEach(cleanup);

function renderHome() {
  return render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );
}

describe("Home", () => {
  it("keeps the research framing and project links together in the introduction", () => {
    renderHome();
    const intro = screen.getByRole("region", { name: "Hi, I’m Harshil!" });

    expect(within(intro).getByText(/I’m a student researcher from the Bay Area/)).toBeInTheDocument();
    expect(within(intro).getByText(/learn by harnessing thermal fluctuations/)).toBeInTheDocument();
    expect(within(intro).getByRole("link", { name: "autonomous robotics" })).toHaveAttribute(
      "href", "/research#autonomous-intelligence",
    );
    expect(within(intro).getByRole("link", { name: "multi-agent systems" })).toHaveAttribute(
      "href", "/research#social-cognition",
    );
    expect(screen.queryByRole("heading", { name: /^(Current|Selected) research$/i })).not.toBeInTheDocument();
  });

  it("shows recent updates, the original personal links, and the writing destinations", () => {
    renderHome();
    const beyond = screen.getByRole("region", { name: "Beyond the lab" });
    const intro = screen.getByRole("region", { name: "Hi, I’m Harshil!" });
    const writing = within(intro).getByRole("list", { name: "Writing" });

    const news = screen.getByRole("region", { name: "Recent updates" });
    expect(within(news).getAllByRole("listitem")).toHaveLength(4);
    expect(within(news).getByText("I presented two talks at the 6th Applied Active Inference Symposium."))
      .toBeInTheDocument();
    expect(screen.getByRole("link", { name: "All updates" })).toHaveAttribute("href", "/updates");
    expect(within(beyond).getByRole("link", { name: "R.I.S.E. Tennis" })).toHaveAttribute(
      "href", "https://risetennis.org/",
    );
    expect(within(beyond).getByRole("link", { name: "SkillSprout" })).toHaveAttribute(
      "href", "https://www.skill-sprout.org/",
    );
    expect(writing).toHaveAttribute("id", "writing");
    expect(within(writing).getByRole("link", { name: "Substack" })).toHaveAttribute(
      "href", "https://substack.com/@harshilshah28",
    );
    expect(within(writing).getByRole("link", { name: "Medium" })).toHaveAttribute(
      "href", "https://medium.com/@harshilshah28",
    );
    expect(within(intro).getByRole("link", { name: "28hshah@gmail.com" })).toHaveAttribute(
      "href", "mailto:28hshah@gmail.com",
    );
  });
});
