"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { BlogPost } from "@/lib/types";
import { formatDate } from "@/lib/data";
import Icon from "./Icon";

interface Props {
  posts: BlogPost[];
}

export default function BlogList({ posts }: Props) {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [activeTag, setActiveTag] = useState("all");

  useEffect(() => {
    const t = window.setTimeout(() => setDebounced(query), 200);
    return () => window.clearTimeout(t);
  }, [query]);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [posts]);

  const visible = useMemo(() => {
    let data = [...posts];
    if (activeTag !== "all") {
      data = data.filter((p) => p.tags.includes(activeTag));
    }
    const q = debounced.trim().toLowerCase();
    if (q) {
      data = data.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    return data;
  }, [posts, activeTag, debounced]);

  return (
    <>
      <div className="toolbar">
        <div className="seg" role="group" aria-label="Filter by tag">
          <button
            type="button"
            className="seg-btn"
            aria-pressed={activeTag === "all"}
            onClick={() => setActiveTag("all")}
          >
            All
          </button>
          {allTags.map((t) => (
            <button
              key={t}
              type="button"
              className="seg-btn"
              aria-pressed={activeTag === t}
              onClick={() => setActiveTag(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="toolbar-right">
          <label className="search">
            <Icon name="search" size={16} />
            <span className="sr-only">Search articles</span>
            <input
              type="search"
              placeholder="Search articles"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
      </div>

      <p className="count" aria-live="polite">
        {visible.length} of {posts.length} articles
      </p>

      {visible.length > 0 ? (
        <div className="posts">
          {visible.map((post) => (
            <Link key={post.slug} className="post" href={`/blog/${post.slug}`}>
              <div className="post-thumb">
                {post.thumbnail && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={post.thumbnail} alt="" loading="lazy" />
                )}
              </div>
              <div className="post-body">
                <p className="post-meta">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  {post.tags[0] && <span> · {post.tags[0]}</span>}
                </p>
                <h2 className="post-title">{post.title}</h2>
                <p className="post-desc">{post.description}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty">
          <p className="empty-title">No articles match this filter.</p>
          <button
            type="button"
            className="btn btn-line btn-sm"
            onClick={() => {
              setActiveTag("all");
              setQuery("");
            }}
          >
            Show all articles
          </button>
        </div>
      )}
    </>
  );
}
