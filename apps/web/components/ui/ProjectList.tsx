"use client";
import { useEffect, useMemo, useState } from "react";
import type { Project } from "@/lib/types";
import Icon from "./Icon";
import ProjectCard from "./ProjectCard";

const FILTERS: Array<{ key: string; label: string }> = [
  { key: "all", label: "All" },
  { key: "fullstack", label: "Full Stack" },
  { key: "backend", label: "Backend" },
  { key: "devops", label: "DevOps" },
  { key: "ai", label: "AI / ML" },
  { key: "design", label: "UI/UX" },
];

interface Props {
  projects: Project[];
}

export default function ProjectList({ projects }: Props) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [sort, setSort] = useState<"newest" | "alpha">("newest");

  useEffect(() => {
    const t = window.setTimeout(() => setDebouncedQuery(query), 200);
    return () => window.clearTimeout(t);
  }, [query]);

  const visible = useMemo(() => {
    let data = [...projects];
    if (filter !== "all") {
      data = data.filter((p) => p.categories.includes(filter));
    }
    const q = debouncedQuery.trim().toLowerCase();
    if (q) {
      data = data.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.problem.toLowerCase().includes(q) ||
          p.stack.some((t) => t.toLowerCase().includes(q)) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    if (sort === "alpha") {
      data.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      data.sort((a, b) => b.year - a.year);
    }
    return data;
  }, [projects, filter, debouncedQuery, sort]);

  const chip = (on: boolean) =>
    `pegas min-h-10 shrink-0 rounded-lg px-3.5 text-sm font-medium ${
      on ? "bg-tinta text-white" : "border border-black/10 bg-white text-navy hover:bg-krem"
    }`;

  return (
    <>
      <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filter by category">
          {FILTERS.map((f) => (
            <button key={f.key} type="button" className={chip(filter === f.key)} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
              {f.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2 md:w-[380px]">
          <label className="relative flex-1">
            <span className="sr-only">Search projects</span>
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-abu">
              <Icon name="search" size={16} />
            </span>
            <input type="search" className="isian min-h-10 !pl-9" placeholder="Search projects" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <label>
            <span className="sr-only">Sort projects</span>
            <select className="isian min-h-10 !w-auto text-sm" value={sort} onChange={(e) => setSort(e.target.value as "newest" | "alpha")}>
              <option value="newest">Newest</option>
              <option value="alpha">A-Z</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mt-6 text-sm text-abu" aria-live="polite">
        {visible.length} of {projects.length} projects
      </p>

      {visible.length > 0 ? (
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {visible.map((p) => (
            <ProjectCard key={p.slug} project={p} detailed />
          ))}
        </div>
      ) : (
        <div className="mt-4 flex flex-col items-center rounded-2xl bg-krem px-6 py-14 text-center">
          <p className="text-lg font-bold">No projects match this filter.</p>
          <button
            type="button"
            className="pegas mt-4 min-h-11 rounded-lg border border-black/10 bg-white px-4 text-[15px] font-medium hover:bg-krem-tua"
            onClick={() => {
              setFilter("all");
              setQuery("");
            }}
          >
            Show all projects
          </button>
        </div>
      )}
    </>
  );
}
