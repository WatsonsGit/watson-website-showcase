import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import { Nav, Footer } from "@/components/layout";
import {
  CrosshatchBg,
  CategoryPill,
  GradientBar,
  Monogram,
  SectionTag,
} from "@/components/ui";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { mdxComponents } from "@/lib/mdx-components";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: ["Watson Saintsulne"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function BlogPost({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { content } = await compileMDX({
    source: post.content,
    components: mdxComponents,
  });

  // Get related posts (same category, exclude current, max 3)
  const allPosts = getAllPosts();
  const related = allPosts
    .filter((p) => p.slug !== post.slug)
    .filter((p) => p.category === post.category)
    .slice(0, 3);

  // If not enough same-category posts, fill from other posts
  const relatedPosts =
    related.length >= 3
      ? related
      : [
          ...related,
          ...allPosts
            .filter((p) => p.slug !== post.slug && p.category !== post.category)
            .slice(0, 3 - related.length),
        ];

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
          {/* Article header + body */}
          <article className="mx-auto" style={{ maxWidth: "750px", padding: "0 24px" }}>
            {/* Category */}
            <CategoryPill category={post.category} />

            {/* Title */}
            <h1
              className="font-display"
              style={{
                fontSize: "clamp(1.75rem, 4vw, 3rem)",
                fontWeight: 700,
                color: "var(--charcoal)",
                lineHeight: 1.15,
                marginTop: "16px",
              }}
            >
              {post.title}
            </h1>

            {/* Metadata line */}
            <p
              className="font-body"
              style={{
                fontSize: "12px",
                color: "#999",
                marginTop: "16px",
                letterSpacing: "0.3px",
              }}
            >
              {formatDate(post.date)} &middot; {post.readTime} &middot; Watson
              Saintsulne
            </p>

            {/* Gradient divider */}
            <div style={{ margin: "24px auto", display: "flex", justifyContent: "center" }}>
              <GradientBar width="48px" height={2} />
            </div>

            {/* MDX body */}
            <div>{content}</div>

            {/* Post footer */}
            <footer
              style={{
                marginTop: "80px",
                paddingTop: "48px",
                borderTop: "1px solid #ddd",
              }}
            >
              {/* Author bio */}
              <div className="flex items-start gap-4">
                <Monogram size="md" />
                <div>
                  <p
                    className="font-display"
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "var(--charcoal)",
                    }}
                  >
                    Watson Saintsulne
                  </p>
                  <p
                    className="font-body"
                    style={{
                      fontSize: "12px",
                      color: "#666",
                      marginTop: "4px",
                      lineHeight: 1.5,
                    }}
                  >
                    Multi-gifted solo entrepreneur, AI systems builder, and
                    founder of Edenville Labs. Helping multi-gifted founders
                    stop living divided and start living defined.
                  </p>
                </div>
              </div>

              {/* Newsletter CTA */}
              <div style={{ marginTop: "40px" }}>
                <SectionTag label="Keep Reading" light />
                <p
                  className="font-body"
                  style={{
                    fontSize: "14px",
                    color: "var(--charcoal)",
                    marginTop: "8px",
                  }}
                >
                  Subscribe to{" "}
                  <Link
                    href="/undivided"
                    style={{
                      color: "var(--ember)",
                      textDecoration: "none",
                      fontWeight: 600,
                    }}
                    className="hover:underline"
                  >
                    Undivided
                  </Link>
                  . One thought. One testimony. One takeaway. Every week.
                </p>
              </div>
            </footer>
          </article>

          {/* Related posts */}
          {relatedPosts.length > 0 && (
            <section
              className="mx-auto"
              style={{
                maxWidth: "1060px",
                padding: "0 24px",
                marginTop: "80px",
              }}
            >
              <h3
                className="font-display"
                style={{
                  fontSize: "28px",
                  fontWeight: 600,
                  color: "var(--charcoal)",
                  marginBottom: "32px",
                }}
              >
                More essays
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedPosts.map((related) => (
                  <article
                    key={related.slug}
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
                    <CategoryPill category={related.category} />

                    <h4
                      className="font-display"
                      style={{
                        fontSize: "18px",
                        fontWeight: 500,
                        lineHeight: 1.3,
                        marginTop: "12px",
                      }}
                    >
                      <Link
                        href={`/blog/${related.slug}`}
                        style={{
                          color: "var(--charcoal)",
                          textDecoration: "none",
                        }}
                        className="hover:text-ember transition-colors duration-200"
                      >
                        {related.title}
                      </Link>
                    </h4>

                    <p
                      className="font-body line-clamp-2"
                      style={{
                        fontSize: "14px",
                        color: "#666",
                        marginTop: "12px",
                        flex: 1,
                      }}
                    >
                      {related.description}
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
                      {new Date(related.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}{" "}
                      &middot; {related.readTime} read
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </main>
      </CrosshatchBg>
      <Footer />
    </>
  );
}
