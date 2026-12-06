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

  const chip = (on: boolean) =>
    `pegas min-h-10 shrink-0 rounded-lg px-3.5 text-sm font-medium ${
      on ? "bg-tinta text-white" : "border border-black/10 bg-white text-navy hover:bg-krem"
    }`;

  return (
    <>
      <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filter by tag">
          <button type="button" className={chip(activeTag === "all")} aria-pressed={activeTag === "all"} onClick={() => setActiveTag("all")}>
            All
          </button>
          {allTags.map((t) => (
            <button key={t} type="button" className={chip(activeTag === t)} aria-pressed={activeTag === t} onClick={() => setActiveTag(t)}>
              {t}
            </button>
          ))}
        </div>
        <label className="relative md:w-[320px]">
          <span className="sr-only">Search articles</span>
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-abu">
            <Icon name="search" size={16} />
          </span>
          <input type="search" className="isian min-h-10 !pl-9" placeholder="Search articles" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>

      <p className="mt-6 text-sm text-abu" aria-live="polite">
        {visible.length} of {posts.length} articles
      </p>

      {visible.length > 0 ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group kartu pegas angkat flex flex-col overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden bg-krem">
                {post.thumbnail && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={post.thumbnail} alt="" loading="lazy" className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm text-abu">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  {post.tags[0] && <> · {post.tags[0]}</>}
                </p>
                <h2 className="mt-1.5 text-lg font-bold leading-6 tracking-tight group-hover:text-merek">{post.title}</h2>
                <p className="mt-2 line-clamp-3 text-[15px] leading-6 text-abu">{post.description}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-4 flex flex-col items-center rounded-2xl bg-krem px-6 py-14 text-center">
          <p className="text-lg font-bold">No articles match this filter.</p>
          <button
            type="button"
            className="pegas mt-4 min-h-11 rounded-lg border border-black/10 bg-white px-4 text-[15px] font-medium hover:bg-krem-tua"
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
