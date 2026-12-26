"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { categories, projects } from "../data";
import { Card } from "../components";
import StretchUnderline from "../stretch-underline";
export default function Archive() {
  const [filter, set] = useState("All"),
    [query, search] = useState("");
  const results = projects.filter(
    (p) =>
      (filter === "All" || p.categories.some((c) => c === filter)) &&
      [p.title, p.summary, ...p.tech]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="filters">
        <div className="category-tabs flex flex-wrap gap-x-5">
          {["All", ...categories].map((c) => (
            <button key={c} aria-pressed={filter === c} onClick={() => set(c)}>
              {c}
            </button>
          ))}
          <StretchUnderline />
        </div>
        <label className="flex items-center gap-2 border-b">
          <Search size={18} />
          <input
            aria-label="Search projects"
            placeholder="Search projects"
            type="search"
            value={query}
            onChange={(e) => search(e.target.value)}
            className="py-3 min-w-0"
          />
        </label>
      </div>
      <div role="status" className={results.length ? "sr-only" : ""}>
        {results.length ? (
          results.length + " projects"
        ) : (
          <>
            No matching projects.{" "}
            <button
              className="underline"
              onClick={() => {
                set("All");
                search("");
              }}
            >
              Clear filters
            </button>
          </>
        )}
      </div>
      <div className="cards">
        {results.map((p) => (
          <Card project={p} key={p.slug} />
        ))}
      </div>
    </>
  );
}
