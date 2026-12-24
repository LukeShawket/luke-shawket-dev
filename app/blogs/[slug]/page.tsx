import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft } from "lucide-react";
import { JsonLd } from "@/app/ui/json-ld";
import { SITE_URL, isoDate } from "@/app/lib/site";
import { getAllPosts, getPostBySlug, slugify } from "@/app/lib/posts";
import type { Metadata } from "next";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const cleanSlug = slugify(resolvedParams.slug);
  const post = await getPostBySlug(cleanSlug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    // Setting title explicitly per post keeps it clean in Google search results
    title: post.title, // the layout adds "| Luke Shawket"
    description: post.snippet || `Read ${post.title} on Luke Shawket's blog.`,
    alternates: {
      canonical: `https://lukeshawket.com/blogs/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.snippet,
      url: `https://lukeshawket.com/blogs/${post.slug}`,
      type: "article",
      publishedTime: isoDate(post.date),
    },
  };
}

export const dynamicParams = true;

// Custom MDX component styling
const mdxComponents = {
  h2: (props: any) => (
    <h2
      className="mt-12 mb-6 text-2xl font-semibold tracking-tight"
      {...props}
    />
  ),
  h3: (props: any) => (
    <h3
      className="mt-8 mb-4 text-xl font-semibold tracking-tight"
      {...props}
    />
  ),
  p: (props: any) => (
    <p
      className="mb-6 text-lg leading-8 text-[var(--foreground)]/85 tracking-normal"
      {...props}
    />
  ),
  ul: (props: any) => (
    <ul className="my-6 ml-6 list-disc space-y-3 text-lg leading-7 text-[var(--foreground)]/85" {...props} />
  ),
  ol: (props: any) => (
    <ol className="my-6 ml-6 list-decimal space-y-3 text-lg leading-7 text-[var(--foreground)]/85" {...props} />
  ),
  li: (props: any) => <li className="pl-1" {...props} />,
  blockquote: (props: any) => (
    <blockquote
      className="my-8 border-l-2 border-ink/25 pl-6 italic text-lg text-[var(--foreground)]/90"
      {...props}
    />
  ),
  code: (props: any) => {
    const isInline = !props.className;
    if (isInline) {
      return (
        <code
          className="rounded-md bg-[var(--foreground)]/10 px-1.5 py-0.5 font-mono text-sm font-medium text-[var(--foreground)]"
          {...props}
        />
      );
    }
    return <code {...props} />;
  },
  pre: (props: any) => (
    <div className="my-8 overflow-hidden rounded-lg bg-ink/5">
      <pre className="p-5 font-mono text-sm overflow-x-auto leading-relaxed" {...props} />
    </div>
  ),
  hr: () => <hr className="my-12 border-t border-[var(--foreground)]/10" />,
  a: (props: any) => (
    <a
      className="font-medium text-[var(--foreground)] underline decoration-[var(--foreground)]/30 underline-offset-4 transition-colors hover:decoration-[var(--foreground)]"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  ),
  img: ({ className, alt, src, ...props }: any) => (
    <span className="my-8 block overflow-hidden rounded-lg">
      <img
        src={src}
        alt={alt || "Blog content image"}
        className={`w-full object-cover ${className || ""}`}
        {...props}
      />
    </span>
  ),
};

interface PostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const resolvedParams = await params;
  const cleanSlug = slugify(resolvedParams.slug);
  const post = await getPostBySlug(cleanSlug);

  if (!post) {
    notFound();
  }

  const url = `${SITE_URL}/blogs/${post.slug}`;

  return (
    <div className="mx-auto max-w-3xl px-2 pt-8 pb-20 sm:px-6 sm:pt-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              headline: post.title,
              description: post.snippet || undefined,
              datePublished: isoDate(post.date),
              keywords: post.tags.join(", ") || undefined,
              url,
              mainEntityOfPage: url,
              author: { "@id": `${SITE_URL}/#luke` },
              isPartOf: { "@id": `${SITE_URL}/#website` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE_URL}/blogs` },
                { "@type": "ListItem", position: 3, name: post.title, item: url },
              ],
            },
          ],
        }}
      />

      <Link
        href="/blogs"
        className="inline-flex items-center gap-2 text-ink/70 transition-colors hover:text-ink"
      >
        <ArrowLeft className="size-4" />
        All posts
      </Link>

      <header className="mt-10">
        <h1 className="text-3xl leading-tight font-semibold tracking-tight">{post.title}</h1>
        {post.snippet && <p className="mt-3 text-lg leading-relaxed text-ink/80">{post.snippet}</p>}
        <p className="mt-3 text-sm text-ink/70">
          {post.date} · {post.tags.join(", ") || post.category}
        </p>
      </header>

      <article className="pt-10">
        {post.content ? (
          <MDXRemote source={post.content} components={mdxComponents} />
        ) : (
          <p className="text-ink/70">No content available for this article.</p>
        )}
      </article>
    </div>
  );
}
