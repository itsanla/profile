"use client";
import { useEffect, useMemo, useState } from "react";
import type { Project } from "@/lib/types";
import Icon from "./Icon";
import ProjectRow from "./ProjectRow";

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

  return (
    <>
      <div className="toolbar">
        <div className="seg" role="group" aria-label="Filter by category">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className="seg-btn"
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="toolbar-right">
          <label className="search">
            <Icon name="search" size={16} />
            <span className="sr-only">Search projects</span>
            <input
              type="search"
              placeholder="Search projects"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <label className="sort">
            <span className="sr-only">Sort projects</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as "newest" | "alpha")}>
              <option value="newest">Newest first</option>
              <option value="alpha">A-Z</option>
            </select>
          </label>
        </div>
      </div>

      <p className="count" aria-live="polite">
        {visible.length} of {projects.length} projects
      </p>

      {visible.length > 0 ? (
        <div className="prow-list">
          {visible.map((p) => (
            <ProjectRow key={p.slug} project={p} detailed />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p className="empty-title">No projects match this filter.</p>
          <button
            type="button"
            className="btn btn-line btn-sm"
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
