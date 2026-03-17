import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { tools, CATEGORIES, Category } from "@/data/tools";
import ToolCard from "@/components/ToolCard";

interface CategoryPageProps {
  params: { slug: string };
}

/** Converts a URL slug back to a Category name */
function slugToCategory(slug: string): Category | undefined {
  return CATEGORIES.find(
    (cat) => cat.toLowerCase().replace(/\s+/g, "-") === slug.toLowerCase()
  );
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    slug: cat.toLowerCase().replace(/\s+/g, "-"),
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = slugToCategory(params.slug);
  if (!category) return {};
  return {
    title: `${category} Tools`,
    description: `Browse prediction market ${category.toLowerCase()} tools and resources. Find the best tools for Polymarket, Kalshi, Manifold, Metaculus, and more.`,
  };
}

/**
 * Category page: shows all tools belonging to a specific category.
 */
export default function CategoryPage({ params }: CategoryPageProps) {
  const category = slugToCategory(params.slug);
  if (!category) notFound();

  const categoryTools = tools.filter((t) => t.categories.includes(category));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm text-gray-500">
        <Link href="/" className="hover:text-violet-300 transition-colors">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-300">{category}</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          {category}{" "}
          <span className="text-gray-500 text-2xl font-normal">Tools</span>
        </h1>
        <p className="mt-3 text-gray-400">
          {categoryTools.length} tool{categoryTools.length !== 1 ? "s" : ""} in the{" "}
          <strong className="text-white">{category}</strong> category
        </p>
      </div>

      {/* Tool grid */}
      {categoryTools.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoryTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center text-gray-500">
          No tools in this category yet.{" "}
          <Link href="/submit" className="text-violet-400 hover:underline">
            Submit one!
          </Link>
        </div>
      )}

      {/* Other categories */}
      <section className="mt-16">
        <h2 className="mb-4 text-lg font-semibold text-white">Browse Other Categories</h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.filter((c) => c !== category).map((cat) => (
            <Link
              key={cat}
              href={`/category/${cat.toLowerCase().replace(/\s+/g, "-")}`}
              className="rounded-full border border-[#30363d] px-4 py-1.5 text-sm text-gray-400 hover:border-violet-500/50 hover:text-white transition-colors"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
