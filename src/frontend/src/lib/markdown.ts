import type { Nodes, Root } from "mdast";
import remarkParse from "remark-parse";
import { unified, type Processor } from "unified";

// The Markdown of abstracts, bios and plain sponsor texts (#884). Sessionize
// accepts it, and most of these texts were still typed as plain text.

/**
 * Narrows the syntax to what people mean when they type a text:
 * - an indented paragraph is a paragraph, not a code block (abstracts of 2025);
 * - a tag is ordinary text. It would be escaped anyway, but as one raw block
 *   that loses its line breaks (bios of the historical import carry some).
 */
export function remarkTypedText(this: Processor) {
  const data = this.data();
  (data.micromarkExtensions ??= []).push({ disable: { null: ["codeIndented", "htmlFlow", "htmlText"] } });
}

/**
 * Shifts the headings so the highest one is an h2: the page already has its h1,
 * and authors start at `#`, `##` or `###` alike.
 */
export function remarkHeadingsUnderTitle() {
  return (tree: Root) => {
    // Headings cannot hold headings, and one inside a list or a quote is no
    // section of the page: the top level is enough.
    const headings = tree.children.filter((node) => node.type === "heading");
    const shift = 2 - Math.min(...headings.map((heading) => heading.depth));
    for (const heading of headings) heading.depth = Math.min(heading.depth + shift, 6) as typeof heading.depth;
  };
}

const parser = unified().use(remarkParse).use(remarkTypedText);

const INLINE = new Set(["emphasis", "strong", "link", "linkReference", "delete", "paragraph", "heading"]);

function nodeText(node: Nodes): string {
  if (node.type === "image" || node.type === "imageReference") return node.alt ?? "";
  if ("value" in node) return node.value;
  if (node.type === "break") return " ";
  if ("children" in node) return node.children.map(nodeText).join(INLINE.has(node.type) ? "" : " ");
  return "";
}

/** The words of a Markdown text on one line, for meta descriptions and JSON-LD. */
export function markdownToText(markdown: string): string {
  return nodeText(parser.parse(markdown)).replace(/\s+/g, " ").trim();
}
