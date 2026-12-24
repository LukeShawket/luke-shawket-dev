"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { BlogPost } from "@/app/lib/posts";

interface BlogFeedProps {
  posts: BlogPost[];
}

export function BlogFeed({ posts }: BlogFeedProps) {
  const [selectedYear, setSelectedYear] = useState<string>("ALL");
  const [selectedTag, setSelectedTag] = useState<string>("ALL");

  // Extract available years
  const availableYears = useMemo(() => {
    const years = new Set<string>();
    posts.forEach((post) => {
      if (post.date) {
        const year = new Date(post.date).getFullYear().toString();
        if (!isNaN(Number(year))) years.add(year);
      }
    });
    return Array.from(years).sort((a, b) => Number(b) - Number(a));
  }, [posts]);

  // Extract available tags
  const availableTags = useMemo(() => {
    const tags = new Set<string>();
    posts.forEach((post) => {
      post.tags?.forEach((tag) => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [posts]);

  // Filter posts
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const postYear = post.date ? new Date(post.date).getFullYear().toString() : null;
      const matchesYear = selectedYear === "ALL" || postYear === selectedYear;
      const matchesTag = selectedTag === "ALL" || post.tags?.includes(selectedTag);
      return matchesYear && matchesTag;
    });
  }, [posts, selectedYear, selectedTag]);

  const hasActiveFilter = selectedYear !== "ALL" || selectedTag !== "ALL";

  return (
    <div className="space-y-3">
      {/* Subtle Top Controls Bar */}
      <div className="flex items-center justify-between text-sm text-ink/70">
        <h2 className="shrink-0 text-xl font-semibold text-ink">More posts</h2>

        {/* Filters Top-Right Corner */}
        <div className="flex items-center gap-2">
          {hasActiveFilter && (
            <button
              onClick={() => {
                setSelectedYear("ALL");
                setSelectedTag("ALL");
              }}
              className="inline-flex items-center gap-1 text-[var(--foreground)] hover:opacity-70 transition-opacity mr-1 cursor-pointer"
              title="Clear filters"
            >
              <X className="h-3 w-3" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}

          {/* Year Dropdown */}
          {availableYears.length > 0 && (
            <select
              aria-label="Filter by year"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="max-w-24 cursor-pointer sm:max-w-36 bg-paper py-1 text-ink/70 hover:text-ink"
            >
              <option value="ALL">Year: All</option>
              {availableYears.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          )}

          {/* Tag Dropdown */}
          {availableTags.length > 0 && (
            <select
              aria-label="Filter by tag"
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="max-w-24 cursor-pointer sm:max-w-36 bg-paper py-1 text-ink/70 hover:text-ink"
            >
              <option value="ALL">Tag: All</option>
              {availableTags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Scrolls on its own, so the page stays short however many posts there are */}
      <div
        tabIndex={0}
        role="region"
        aria-label="More posts"
        className="max-h-80 overflow-y-auto border-y border-ink/10 pr-4 [scrollbar-color:color-mix(in_srgb,var(--foreground)_25%,transparent)_transparent] [scrollbar-width:thin]"
      >
        {filteredPosts.length === 0 && <p className="py-6 text-ink/70">No posts match these filters.</p>}
        <ul>
          {filteredPosts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blogs/${post.slug}`} className="group block py-3">
                <span className="flex items-baseline justify-between gap-6">
                  <h3 className="font-medium underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-ink/40">
                    {post.title}
                  </h3>
                  <time className="shrink-0 text-sm text-ink/70">{post.date}</time>
                </span>
                {post.snippet && <p className="mt-0.5 line-clamp-2 text-ink/70">{post.snippet}</p>}
                <p className="mt-0.5 text-sm text-ink/70">{post.tags.join(", ") || post.category}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
