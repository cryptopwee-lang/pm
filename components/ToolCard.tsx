import Link from "next/link";
import { Tool } from "@/data/tools";
import PlatformBadge from "./PlatformBadge";
import CategoryBadge from "./CategoryBadge";

interface ToolCardProps {
  tool: Tool;
}

/**
 * Card component displayed in grid views (homepage, category pages).
 * Shows tool name, description, category/platform badges, and a Visit Website CTA.
 */
export default function ToolCard({ tool }: ToolCardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-xl border border-[#30363d] bg-[#161b22] p-5
        transition-all duration-200 hover:border-violet-500/50 hover:shadow-glow hover:-translate-y-0.5
        ${tool.featured ? "ring-1 ring-violet-500/30" : ""}`}
    >
      {/* Featured badge */}
      {tool.featured && (
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/20 px-2 py-0.5 text-xs font-semibold text-violet-300 border border-violet-500/30">
            ⭐ Featured
          </span>
        </div>
      )}

      {/* Tool icon placeholder */}
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#21262d] text-xl font-bold text-violet-400 border border-[#30363d]">
        {tool.name.charAt(0)}
      </div>

      {/* Name & tagline */}
      <h3 className="mb-1 text-base font-semibold text-white leading-snug pr-16">
        {tool.name}
      </h3>
      <p className="mb-3 text-sm text-gray-400 line-clamp-2 leading-relaxed">
        {tool.description}
      </p>

      {/* Category badges */}
      <div className="mb-2 flex flex-wrap gap-1">
        {tool.categories.map((cat) => (
          <CategoryBadge key={cat} category={cat} />
        ))}
      </div>

      {/* Platform badges */}
      <div className="mb-4 flex flex-wrap gap-1">
        {tool.platforms.map((p) => (
          <PlatformBadge key={p} platform={p} />
        ))}
      </div>

      {/* Spacer + CTAs */}
      <div className="mt-auto flex items-center gap-2">
        <a
          href={tool.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-lg bg-violet-600 px-3 py-2 text-center text-sm font-medium text-white
            hover:bg-violet-500 transition-colors duration-150"
        >
          Visit Website
        </a>
        <Link
          href={`/product/${tool.slug}`}
          className="rounded-lg border border-[#30363d] px-3 py-2 text-sm font-medium text-gray-300
            hover:border-violet-500/50 hover:text-white transition-colors duration-150"
        >
          Details
        </Link>
      </div>
    </div>
  );
}
