import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

export type Category =
  | "faith-growth"
  | "ai-systems"
  | "take-action"
  | "philosophy"
  | "build-in-public";

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: Category;
  tags: string[];
  readTime: string;
  featured: boolean;
  draft: boolean;
  image?: string;
  content: string;
}

const BLOG_DIR = path.join(process.cwd(), "content/blog");

function parseMdxFile(filename: string): Post {
  const filePath = path.join(BLOG_DIR, filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const stats = readingTime(content);

  // Derive slug from filename: strip YYYY-MM-DD- prefix and .mdx extension
  const slug = filename.replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/\.mdx$/, "");

  return {
    slug,
    title: data.title ?? "",
    description: data.description ?? "",
    date: data.date ?? "",
    category: data.category ?? "philosophy",
    tags: data.tags ?? [],
    readTime: data.readTime ?? `${stats.minutes} min`,
    featured: data.featured ?? false,
    draft: data.draft ?? false,
    image: data.image,
    content,
  };
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"));

  return files
    .map(parseMdxFile)
    .filter((post) => !post.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): Post | null {
  if (!fs.existsSync(BLOG_DIR)) return null;

  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"));
  const match = files.find((f) => {
    const fileSlug = f.replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/\.mdx$/, "");
    return fileSlug === slug;
  });

  if (!match) return null;
  return parseMdxFile(match);
}

export function getPostsByCategory(category: string): Post[] {
  return getAllPosts().filter((post) => post.category === category);
}
