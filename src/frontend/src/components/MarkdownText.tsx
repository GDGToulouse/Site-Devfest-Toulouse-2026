import Markdown from "react-markdown";
import remarkBreaks from "remark-breaks";

import { remarkHeadingsUnderTitle, remarkTypedText } from "@/lib/markdown";

const REMARK_PLUGINS = [remarkTypedText, remarkBreaks, remarkHeadingsUnderTitle];

interface MarkdownTextProps {
  text: string;
  linkRel?: string;
  className?: string;
}

// A text typed by a speaker or a sponsor, its Markdown rendered (#884). Keep it
// in server components: the parser then never reaches the browser. The library
// builds React elements, no HTML string, and drops `javascript:` addresses.
export default function MarkdownText({ text, linkRel = "noopener noreferrer", className = "" }: MarkdownTextProps) {
  return (
    <div className={`article-content break-words text-lg leading-relaxed text-noir ${className}`}>
      <Markdown
        remarkPlugins={REMARK_PLUGINS}
        components={{
          // A refused address comes back empty: its words stay, with nothing to click.
          a: ({ href, children }) =>
            href ? (
              <a href={href} target="_blank" rel={linkRel}>
                {children}
              </a>
            ) : (
              <>{children}</>
            ),
          // No image from a third party: it would call that host on every visit.
          img: ({ alt }) => <>{alt}</>,
        }}
      >
        {text}
      </Markdown>
    </div>
  );
}
