import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import Research from "./Research";

afterEach(cleanup);

describe("Research", () => {
  it("renders research themes and their canonical anchors", () => {
    render(
      <MemoryRouter>
        <Research />
      </MemoryRouter>,
    );
    for (const [heading, id] of [
      ["Robotics", "autonomous-intelligence"],
      ["Multi-Agent Systems", "social-cognition"],
      ["Thermodynamic Computing", "thermodynamic-computing"],
      ["Biomedical AI", "biomedical-ai"],
    ]) {
      expect(
        screen.getByRole("heading", { level: 2, name: heading }).closest("section"),
      ).toHaveAttribute("id", id);
    }
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(4);
    expect(document.title).toBe("Research | Harshil Shah");
  });

  it("shows names and a single project website inside VAMAI", () => {
    render(
      <MemoryRouter>
        <Research />
      </MemoryRouter>,
    );
    const robotics = screen.getByRole("region", { name: "Robotics" });
    const vamai = within(robotics).getByText("VAMAI", { selector: "summary" });
    fireEvent.click(vamai);

    expect(within(robotics).getByText("Satyaki Maitra", { exact: true })).toBeVisible();
    expect(
      within(vamai.closest("details")).getByRole("link", { name: "Project website" }),
    ).toHaveAttribute("href", "https://www.shahmaitraresearch.com/vamai");
    expect(within(robotics).getAllByRole("link", { name: "Project website" })).toHaveLength(1);
    expect(screen.queryByRole("link", { name: "Related publications" })).not.toBeInTheDocument();
  });

  it("lets readers expand named robotics and multi-agent projects independently", () => {
    render(
      <MemoryRouter>
        <Research />
      </MemoryRouter>,
    );
    const robotics = screen.getByRole("region", { name: "Robotics" });
    const multiAgent = screen.getByRole("region", { name: "Multi-Agent Systems" });
    const vamai = within(robotics).getByText("VAMAI", { selector: "summary" });
    const navigation = within(robotics).getByText(
      "An Active Inference Approach to Autonomous Navigation",
      { selector: "summary" },
    );

    fireEvent.click(navigation);
    expect(navigation.closest("details")).toHaveAttribute("open");
    expect(vamai.closest("details")).not.toHaveAttribute("open");
    expect(within(navigation.closest("details")).getByRole("link", { name: "GitHub" }))
      .toHaveAttribute("href", "https://github.com/JojiGitHub/Active-Inference-2025");
    expect(within(navigation.closest("details")).getByRole("link", { name: "Poster" }))
      .toBeVisible();

    const affect = within(multiAgent).getByText(
      "Partner-Specific Affective Precision in Social Active Inference",
      { selector: "summary" },
    );
    fireEvent.click(affect);
    expect(within(affect.closest("details")).getByRole("link", { name: "Preprint" }))
      .toHaveAttribute("href", "https://arxiv.org/abs/2609.24876");
    expect(screen.queryByText("Project details", { selector: "summary" })).not.toBeInTheDocument();
  });

  it("lets readers expand a biomedical collaboration independently", () => {
    render(
      <MemoryRouter>
        <Research />
      </MemoryRouter>,
    );
    const biomedical = screen.getByRole("region", { name: "Biomedical AI" });
    expect(within(biomedical).getByText(/I am also involved in collaborative research/)).toBeVisible();
    const projects = biomedical.querySelectorAll("details");
    expect(projects).toHaveLength(3);

    fireEvent.click(within(biomedical).getByText("fMRI Foundation Model"));
    expect(projects[0]).not.toHaveAttribute("open");
    expect(projects[1]).not.toHaveAttribute("open");
    expect(projects[2]).toHaveAttribute("open");
    expect(within(projects[2]).getByRole("link", { name: "MedARC" })).toHaveAttribute(
      "href", "https://www.medarc.ai/",
    );
  });
});
