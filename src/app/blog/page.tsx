import type { Metadata } from "next";
import Link from "next/link";
import { Nav, Footer } from "@/components/layout";
import { CrosshatchBg, CategoryPill } from "@/components/ui";
import { getAllPosts } from "@/lib/blog";
import type { Category } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — Watson Saintsulne",
  description:
    "Ideas on AI systems, solo entrepreneurship, faith-driven performance, and building a life that compounds.",
  openGraph: {
    title: "Blog — Watson Saintsulne",
    description:
      "Ideas on AI systems, solo entrepreneurship, faith-driven performance, and building a life that compounds.",
  },
};

const categories: { key: Category | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ai-systems", label: "AI & Systems" },
  { key: "faith-growth", label: "Faith & Growth" },
  { key: "take-action", label: "Take Action" },
  { key: "philosophy", label: "Philosophy" },
  { key: "build-in-public", label: "Build in Public" },
];

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <>
      <Nav />
      <CrosshatchBg>
        <main
          style={{
            backgroundColor: "var(--cream)",
            minHeight: "100vh",
            paddingTop: "120px",
            paddingBottom: "80px",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "1060px", padding: "0 24px" }}>
            {/* Header */}
            <h1
              className="font-display"
              style={{
                fontSize: "48px",
                fontWeight: 700,
                color: "var(--charcoal)",
                lineHeight: 1.1,
              }}
            >
              Essays
            </h1>
            <p
              className="font-tagline italic"
              style={{
                fontSize: "20px",
                color: "var(--gold)",
                marginTop: "12px",
              }}
            >
              Frameworks, stories, and systems.
            </p>

            {/* Category filter row */}
            <div
              className="flex flex-wrap gap-2"
              style={{ marginTop: "32px" }}
            >
              {categories.map((cat) => (
                <CategoryPill
                  key={cat.key}
                  category={cat.key === "all" ? "default" : cat.key}
                  text={cat.label}
                />
              ))}
            </div>

            {/* Post grid */}
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              style={{ marginTop: "48px" }}
            >
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="hover-lift"
                  style={{
                    backgroundColor: "var(--parchment)",
                    border: "1px solid rgba(196, 165, 116, 0.4)",
                    borderRadius: "12px",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <CategoryPill category={post.category} />

                  <h2
                    className="font-display"
                    style={{
                      fontSize: "18px",
                      fontWeight: 500,
                      lineHeight: 1.3,
                      marginTop: "12px",
                    }}
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      style={{
                        color: "var(--charcoal)",
                        textDecoration: "none",
                      }}
                      className="hover:text-ember transition-colors duration-200"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  <p
                    className="font-body line-clamp-2"
                    style={{
                      fontSize: "14px",
                      color: "#666",
                      marginTop: "12px",
                      flex: 1,
                    }}
                  >
                    {post.description}
                  </p>

                  <div
                    className="font-tech"
                    style={{
                      fontSize: "10px",
                      color: "#999",
                      marginTop: "16px",
                      paddingTop: "12px",
                      borderTop: "1px solid #ddd",
                    }}
                  >
                    {formatDate(post.date)} &middot; {post.readTime} read
                  </div>
                </article>
              ))}
            </div>

            {posts.length === 0 && (
              <p
                className="font-body"
                style={{
                  textAlign: "center",
                  color: "#999",
                  marginTop: "80px",
                  fontSize: "16px",
                }}
              >
                No essays yet. Check back soon.
              </p>
            )}
          </div>
        </main>
      </CrosshatchBg>
      <Footer />
    </>
  );
}
