import { describe, it, expect } from "vitest";

import { markdownToText } from "./markdown";

// #884 — meta descriptions and JSON-LD take the words, never the syntax.
describe("markdownToText", () => {
  it("should leave a plain text as it reads, on one line", () => {
    expect(markdownToText("Première ligne\nseconde ligne\n\nUn paragraphe")).toBe(
      "Première ligne seconde ligne Un paragraphe",
    );
  });

  it("should drop headings, emphasis, lists and quotes", () => {
    expect(markdownToText("## 1. Introduction\n\nDu **gras**, de l'*italique*\n\n- un\n- deux\n\n> cité")).toBe(
      "1. Introduction Du gras, de l'italique un deux cité",
    );
  });

  it("should keep a link's words and drop its address", () => {
    expect(markdownToText("Avec [Venom](https://github.com/ovh/venom) et [CakeML]\n\n[CakeML]: https://cakeml.org")).toBe(
      "Avec Venom et CakeML",
    );
  });

  it("should keep the words of code and the alternative text of an image", () => {
    expect(markdownToText("`npm install`\n\n```java\nint a = 1;\n```\n\n![un schéma](https://example.com/a.png)")).toBe(
      "npm install int a = 1; un schéma",
    );
  });

  it("should answer an empty string for an empty text", () => {
    expect(markdownToText("")).toBe("");
  });
});
