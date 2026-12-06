import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

import { SPONSORED_LINK_REL } from "@/lib/html";
import MarkdownText from "./MarkdownText";

// #884 — Sessionize takes Markdown in abstracts and bios; the pages showed its
// syntax as is. These texts come from speakers: no HTML of theirs may run.
describe("MarkdownText (#884)", () => {
  it("should render lists, emphasis and code", () => {
    const { container } = render(<MarkdownText text={"- **un**\n- *deux*\n\n```java\nint a = 1;\n```"} />);

    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(container.querySelector("strong")).toHaveTextContent("un");
    expect(container.querySelector("em")).toHaveTextContent("deux");
    expect(container.querySelector("pre code")).toHaveTextContent("int a = 1;");
  });

  it("should start its headings right under the page's title, whatever their depth", () => {
    render(<MarkdownText text={"### Plan\n\n#### Détail"} />);

    expect(screen.getByRole("heading", { level: 2, name: "Plan" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Détail" })).toBeInTheDocument();
  });

  it("should never add a second title to the page", () => {
    render(<MarkdownText text={"# Introduction"} />);

    expect(screen.getByRole("heading", { level: 2, name: "Introduction" })).toBeInTheDocument();
  });

  it("should open links in a new tab without handing over the page", () => {
    render(<MarkdownText text="[Venom](https://github.com/ovh/venom)" />);

    const link = screen.getByRole("link", { name: "Venom" });
    expect(link).toHaveAttribute("href", "https://github.com/ovh/venom");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("should qualify a sponsor's links as sponsored (#495)", () => {
    render(<MarkdownText text="[Site](https://example.com)" linkRel={SPONSORED_LINK_REL} />);

    expect(screen.getByRole("link", { name: "Site" })).toHaveAttribute("rel", SPONSORED_LINK_REL);
  });

  it("should keep the words of a script link, without the link", () => {
    const { container } = render(<MarkdownText text="[clic](javascript:alert(1))" />);

    expect(container).toHaveTextContent("clic");
    expect(container.querySelector("a")).toBeNull();
    expect(container.innerHTML).not.toContain("javascript:");
  });

  it("should show HTML as text, never run it", () => {
    const { container } = render(
      <MarkdownText text={'<script>alert(1)</script>\n\nAvant <img src=x onerror="alert(1)"> après'} />,
    );

    expect(container.querySelector("script, img")).toBeNull();
    expect(container).toHaveTextContent('<script>alert(1)</script> Avant <img src=x onerror="alert(1)"> après');
  });

  it("should load no image from a third party, and show its alternative text", () => {
    const { container } = render(<MarkdownText text="![un schéma](https://example.com/a.png)" />);

    expect(container.querySelector("img")).toBeNull();
    expect(container).toHaveTextContent("un schéma");
  });

  it("should keep the line breaks of a plain text", () => {
    const { container } = render(<MarkdownText text={"Ligne une\nligne deux\n\nParagraphe"} />);

    expect(container.querySelectorAll("p")).toHaveLength(2);
    expect(container.querySelectorAll("br")).toHaveLength(1);
  });

  it("should keep the line breaks of a text carrying old HTML tags", () => {
    const { container } = render(<MarkdownText text={"<p>Ligne une\nligne deux</p>"} />);

    expect(container.querySelectorAll("br")).toHaveLength(1);
  });

  // Two abstracts of 2025 indent their paragraphs: standard Markdown would
  // turn them into code blocks.
  it("should not take an indented paragraph for code", () => {
    const { container } = render(<MarkdownText text={"Un début.\n\n    Un paragraphe indenté."} />);

    expect(container.querySelector("pre")).toBeNull();
    expect(screen.getByText("Un paragraphe indenté.")).toBeInTheDocument();
  });
});
