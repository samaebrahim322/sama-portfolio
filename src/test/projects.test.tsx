import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Projects } from "@/components/portfolio/Projects";

describe("Projects section", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = vi.fn();
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows SATA details and its live link under All and Custom-Coded", () => {
    render(<Projects />);

    const projectName = "SATA Engineering Consultancy";
    const liveUrl = "https://sata-sigma.vercel.app/";

    const projectCard = screen.getByRole("heading", { name: projectName }).closest("li");
    if (!projectCard) throw new Error("SATA project card was not rendered");

    expect(within(projectCard).getByText("Custom-Coded")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Developed a modern, responsive corporate website for an engineering consultancy using Next.js and React, featuring bilingual Arabic and English interfaces.",
      ),
    ).toBeVisible();
    expect(screen.getByText("Custom-Coded")    ).toBeInTheDocument();
    for (const technology of [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Next-intl",
    ]) {
      expect(screen.getByText(technology)).toBeInTheDocument();
    }
    expect(
      within(projectCard).getByRole("link", { name: /Live Website/ }),
    ).toHaveAttribute("href", liveUrl);

    fireEvent.click(screen.getByRole("tab", { name: "Custom-Coded" }));
    expect(screen.getByRole("heading", { name: projectName })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Website" }));
    expect(
      screen.queryByRole("heading", { name: projectName }),
    ).not.toBeInTheDocument();
  });
});
