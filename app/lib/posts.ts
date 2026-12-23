import matter from "gray-matter";

export interface BlogPost {
  title: string;
  slug: string;
  date: string;
  category: string;
  snippet: string;
  tags: string[];
  published: boolean;
  featured: boolean;
  content?: string;
}

/**
 * Converts strings or file names with spaces/uppercase into clean URL-safe slugs
 */
export function slugify(text: string): string {
  return decodeURIComponent(text)
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\.mdx?$/, "") // Remove file extension
    .replace(/\s+/g, "-") // Convert spaces to hyphens
    .replace(/[^\w\-]+/g, "") // Remove remaining non-word characters
    .replace(/\-\-+/g, "-"); // Collapse multiple hyphens
}

/**
 * Rewrites relative image paths (/images/... or images/...) in Markdown & HTML tags
 * to point to full raw.githubusercontent.com URLs.
 */
function fixImageUrls(content: string): string {
  const rawBaseUrl = "https://raw.githubusercontent.com/LukeShawket/blogs/main";

  // Fix Markdown syntax: ![alt](/images/...) or ![alt](images/...)
  let fixed = content.replace(
    /!\[(.*?)\]\(\s*\/??(images\/.*?)\s*\)/g,
    `![$1](${rawBaseUrl}/$2)`
  );

  // Fix HTML tag syntax: <img ... src="/images/..." ... /> or src="images/..."
  fixed = fixed.replace(
    /<img([^>]*)\ssrc=["']\/??(images\/[^"']+)["']([^>]*)>/g,
    `<img$1 src="${rawBaseUrl}/$2"$3>`
  );

  return fixed;
}

// How long GitHub's answers are reused, in seconds. A new post shows up within this time.
const REVALIDATE = 300;

/**
 * Loads every published post, newest first. Throws if GitHub doesn't answer, so that a post
 * isn't reported as missing (404) to visitors and search engines when only GitHub had a problem.
 */
async function loadPosts(): Promise<BlogPost[]> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(
    "https://api.github.com/repos/LukeShawket/blogs/git/trees/main?recursive=1",
    {
      headers,
      next: { revalidate: REVALIDATE },
    }
  );

  if (!res.ok) throw new Error(`GitHub posts API error: ${res.status}`);

  const data = await res.json();
  const tree: { path: string; type: string }[] = data.tree || [];

  const markdownFiles = tree.filter((file) => {
    const isFile = file.type === "blob";
    const isMarkdown = file.path.endsWith(".mdx") || file.path.endsWith(".md");
    const isReadme = file.path.toLowerCase().includes("readme");
    return isFile && isMarkdown && !isReadme;
  });

  const posts: (BlogPost | null)[] = await Promise.all(
    markdownFiles.map(async (file) => {
      const rawUrl = `https://raw.githubusercontent.com/LukeShawket/blogs/main/${file.path}`;
      const rawRes = await fetch(rawUrl, { next: { revalidate: REVALIDATE } });

      if (!rawRes.ok) throw new Error(`Could not load ${file.path}: ${rawRes.status}`);

      const rawContent = await rawRes.text();
      const { data: frontmatter, content } = matter(rawContent);

      const filename = file.path.split("/").pop() || file.path;
      const rawSlug = frontmatter.slug || filename;

      // Strip leading '#' from tags automatically
      const rawTags = Array.isArray(frontmatter.tags) ? frontmatter.tags : [];
      const cleanedTags = rawTags.map((tag: string) =>
        String(tag).replace(/^#/, "").trim()
      );

      // Convert relative image URLs to raw GitHub URLs
      const processedContent = content ? fixImageUrls(content) : undefined;

      return {
        title: frontmatter.title || "Untitled Post",
        slug: slugify(rawSlug),
        date: frontmatter.date ? String(frontmatter.date) : "Recent",
        category: frontmatter.category || cleanedTags[0] || "General",
        snippet: frontmatter.description || frontmatter.snippet || "",
        tags: cleanedTags,
        published: frontmatter.published !== false,
        featured: Boolean(frontmatter.featured),
        content: processedContent,
      };
    })
  );

  return posts
    .filter((post): post is BlogPost => post !== null && post.published)
    .sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));
}

export async function getAllPosts(): Promise<BlogPost[]> {
  try {
    return await loadPosts();
  } catch (error) {
    console.error("Error fetching posts from GitHub:", error);
    return [];
  }
}

export async function getLatestPosts(limit: number = 10): Promise<BlogPost[]> {
  const posts = await getAllPosts();
  return posts.slice(0, limit);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const posts = await loadPosts();
  const targetSlug = slugify(slug);
  return posts.find((p) => p.slug === targetSlug) || null;
}

/**
 * Fetches the post about how this website was made
 */
export async function getAboutWebsitePost(): Promise<BlogPost | null> {
  const posts = await getAllPosts();
  return (
    posts.find(
      (p) =>
        p.slug === "portfolio-web-development-nextjs" ||
        /about (my|this) website/i.test(p.title)
    ) || null
  );
}