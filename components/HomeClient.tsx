"use client";

import { useState, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Tool, CATEGORIES, Category } from "@/data/tools";
import ToolCard from "./ToolCard";

interface HomeClientProps {
  tools: Tool[];
  initialCategory: string;
}

/**
 * Client component handling real-time search and category filtering on the homepage.
 * Category changes update the URL query param (?category=...) for shareability.
 */
export default function HomeClient({ tools, initialCategory }: HomeClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState("");
  const activeCategory = searchParams.get("category") || initialCategory || "";

  // Filter tools by active category and search query
  const filtered = useMemo(() => {
    let result = tools;

    if (activeCategory) {
      result = result.filter((t) =>
        t.categories.some(
          (c) => c.toLowerCase().replace(/\s+/g, "-") === activeCategory.toLowerCase()
        )
      );
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.tagline.toLowerCase().includes(q)
      );
    }

    return result;
  }, [tools, activeCategory, search]);

  // Update URL when category changes
  const handleCategoryClick = (cat: Category | "") => {
    const slug = cat ? cat.toLowerCase().replace(/\s+/g, "-") : "";
    const params = new URLSearchParams(searchParams.toString());
    if (slug) {
      params.set("category", slug);
    } else {
      params.delete("category");
    }
    router.push(`/?${params.toString()}`);
  };

  return (
    <div>
      {/* Search bar */}
      <div className="mx-auto max-w-2xl px-4">
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search tools by name or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-[#30363d] bg-[#161b22] py-3 pl-10 pr-4 text-sm text-white
              placeholder-gray-500 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
          />
        </div>
      </div>

      {/* Category filter tabs */}
      <div className="mt-8 flex flex-wrap justify-center gap-2 px-4">
        <button
          onClick={() => handleCategoryClick("")}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            !activeCategory
              ? "bg-violet-600 text-white"
              : "border border-[#30363d] text-gray-400 hover:border-violet-500/50 hover:text-white"
          }`}
        >
          All Tools
        </button>
        {CATEGORIES.map((cat) => {
          const slug = cat.toLowerCase().replace(/\s+/g, "-");
          const isActive = activeCategory === slug;
          return (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-violet-600 text-white"
                  : "border border-[#30363d] text-gray-400 hover:border-violet-500/50 hover:text-white"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Results count */}
      <div className="mt-8 px-4 text-sm text-gray-500 text-center">
        {filtered.length === 0
          ? "No tools found"
          : `Showing ${filtered.length} tool${filtered.length === 1 ? "" : "s"}`}
        {activeCategory && ` in ${activeCategory.replace(/-/g, " ")}`}
        {search && ` matching "${search}"`}
      </div>

      {/* Tool cards grid */}
      {filtered.length > 0 ? (
        <div className="mt-4 grid gap-4 px-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="mt-16 text-center">
          <p className="text-4xl mb-4">🔍</p>
          <p className="text-gray-400">No tools match your search. Try a different query or category.</p>
        </div>
      )}
    </div>
  );
}
