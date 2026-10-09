import type { ReactNode } from "react";
import type { MDXComponents } from "mdx/types";
import { QuoteBlock } from "@/components/ui";

/* ─── Callout ─── */
interface CalloutProps {
  type?: "thought" | "testimony" | "takeaway";
  children: ReactNode;
}

function Callout({ type = "thought", children }: CalloutProps) {
  const styles: Record<string, React.CSSProperties> = {
    thought: {
      borderLeft: "4px solid var(--ember)",
      backgroundColor: "var(--warm-white)",
      padding: "20px 24px",
      borderRadius: "6px",
      margin: "32px 0",
    },
    testimony: {
      borderLeft: "4px solid transparent",
      borderImage: "linear-gradient(to bottom, #AD5038, #C4A574) 1",
      backgroundColor: "var(--warm-white)",
      padding: "20px 24px",
      borderRadius: "0",
      margin: "32px 0",
      fontStyle: "italic",
    },
    takeaway: {
      backgroundColor: "rgba(173, 80, 56, 0.08)",
      border: "1px solid rgba(173, 80, 56, 0.15)",
      padding: "20px 24px",
      borderRadius: "6px",
      margin: "32px 0",
    },
  };

  return (
    <aside style={styles[type]} className="font-reading">
      <div style={{ fontSize: "17px", lineHeight: 1.85, color: "var(--charcoal)" }}>
        {children}
      </div>
    </aside>
  );
}

/* ─── MDX Component Map ─── */
export const mdxComponents: MDXComponents = {
  h2: ({ children, ...props }) => (
    <h2
      className="font-display"
      style={{
        fontSize: "28px",
        fontWeight: 600,
        color: "var(--charcoal)",
        marginTop: "48px",
        marginBottom: "16px",
        lineHeight: 1.3,
      }}
      {...props}
    >
      {children}
    </h2>
  ),

  h3: ({ children, ...props }) => (
    <h3
      className="font-display"
      style={{
        fontSize: "22px",
        fontWeight: 500,
        color: "var(--charcoal)",
        marginTop: "36px",
        marginBottom: "12px",
        lineHeight: 1.3,
      }}
      {...props}
    >
      {children}
    </h3>
  ),

  p: ({ children, ...props }) => (
    <p
      className="font-reading"
      style={{
        fontSize: "17px",
        color: "var(--charcoal)",
        lineHeight: 1.85,
        marginBottom: "20px",
      }}
      {...props}
    >
      {children}
    </p>
  ),

  blockquote: ({ children }) => {
    // Extract text from blockquote children (MDX wraps in <p>)
    function extractText(node: React.ReactNode): string {
      if (typeof node === "string") return node;
      if (typeof node === "number") return String(node);
      if (!node) return "";
      if (Array.isArray(node)) return node.map(extractText).join("");
      if (typeof node === "object" && "props" in node) {
        return extractText((node as React.ReactElement<{ children?: React.ReactNode }>).props.children);
      }
      return "";
    }
    return <QuoteBlock text={extractText(children)} />;
  },

  a: ({ children, href, ...props }) => (
    <a
      href={href}
      className="font-reading hover:underline"
      style={{
        color: "var(--ember)",
        textDecoration: "none",
        transition: "text-decoration 200ms ease",
      }}
      {...props}
    >
      {children}
    </a>
  ),

  ul: ({ children, ...props }) => (
    <ul
      className="font-reading"
      style={{
        fontSize: "17px",
        lineHeight: 1.85,
        color: "var(--charcoal)",
        marginLeft: "24px",
        marginBottom: "20px",
        listStyleType: "disc",
      }}
      {...props}
    >
      {children}
    </ul>
  ),

  ol: ({ children, ...props }) => (
    <ol
      className="font-reading"
      style={{
        fontSize: "17px",
        lineHeight: 1.85,
        color: "var(--charcoal)",
        marginLeft: "24px",
        marginBottom: "20px",
        listStyleType: "decimal",
      }}
      {...props}
    >
      {children}
    </ol>
  ),

  li: ({ children, ...props }) => (
    <li
      style={{ marginBottom: "8px" }}
      {...props}
    >
      {children}
    </li>
  ),

  code: ({ children, ...props }) => (
    <code
      className="font-tech"
      style={{
        fontSize: "13px",
        backgroundColor: "#f5f5f5",
        padding: "2px 6px",
        borderRadius: "3px",
        color: "var(--charcoal)",
      }}
      {...props}
    >
      {children}
    </code>
  ),

  pre: ({ children, ...props }) => (
    <pre
      className="font-tech"
      style={{
        fontSize: "13px",
        backgroundColor: "#181818",
        color: "#ccc",
        padding: "16px",
        borderRadius: "8px",
        overflowX: "auto",
        marginBottom: "24px",
        lineHeight: 1.7,
      }}
      {...props}
    >
      {children}
    </pre>
  ),

  Callout,
};
