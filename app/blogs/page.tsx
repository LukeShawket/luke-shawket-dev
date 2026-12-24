import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/app/lib/posts";
import { BlogFeed } from "@/app/ui/blog-feed";

// Explicit metadata for the Blogs page
export const metadata: Metadata = {
  title: "Blogs",
  alternates: { canonical: "/blogs" },
  description: "Long-form writing on code, technology, and everything in between.",
  
};

export default async function BlogsPage() {
  const posts = await getAllPosts();

  // The newest post is shown on its own, the others in the feed below it
  const [latestPost, ...olderPosts] = posts;

  return (
    <div className="mx-auto max-w-4xl px-2 pt-10 pb-20 sm:px-6 sm:pt-16 xl:pt-24">
      <h1 className="text-3xl font-semibold tracking-tight">Blogs</h1>

      {!latestPost && <p className="mt-4 text-ink/70">No posts to show right now.</p>}

      {latestPost && (
        <section className="mt-10">
          <p className="flex items-baseline justify-between gap-6 text-sm text-ink/70">
            <span>Latest post</span>
            <time className="shrink-0">{latestPost.date}</time>
          </p>
          <Link href={`/blogs/${latestPost.slug}`} className="group mt-2 block">
            <h2 className="text-xl font-semibold underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-ink/40">
              {latestPost.title}
            </h2>
            {latestPost.snippet && <p className="mt-2 text-lg leading-relaxed text-ink/80">{latestPost.snippet}</p>}
            {latestPost.tags.length > 0 && <p className="mt-2 text-sm text-ink/70">{latestPost.tags.join(", ")}</p>}
          </Link>
        </section>
      )}

      {olderPosts.length > 0 && (
        <section className="mt-16">
          <BlogFeed posts={olderPosts} />
        </section>
      )}
    </div>
  );
}
