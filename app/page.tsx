import type { Metadata } from "next";
import { Suspense } from "react";
import { tools, CATEGORIES } from "@/data/tools";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Prediction Market Ecosystem — Tools, Apps & Resources",
  description:
    "Browse the ultimate directory of tools, apps, and resources for prediction market traders. Covering Polymarket, Kalshi, Manifold, Opinion, Metaculus, and more.",
};

interface HomePageProps {
  searchParams: { category?: string };
}

/**
 * Homepage: hero section, stats bar, category filters, and tool card grid.
 * Search and category filtering are handled client-side in HomeClient.
 */
export default function HomePage({ searchParams }: HomePageProps) {
  const initialCategory = searchParams.category || "";
  const featuredCount = tools.filter((t) => t.featured).length;

  return (
    <div>
      {/* Hero section */}
      <section className="relative overflow-hidden pt-16 pb-12 text-center px-4">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 flex items-start justify-center">
          <div className="h-72 w-72 rounded-full bg-violet-600/10 blur-3xl" />
        </div>

        <div className="relative">
          <div className="mb-4 inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300">
            🚀 {tools.length} tools listed across {CATEGORIES.length} categories
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Prediction Market{" "}
            <span className="bg-gradient-to-r from-violet-400 to-purple-300 bg-clip-text text-transparent">
              Ecosystem
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">
            The ultimate directory of tools, apps &amp; resources for prediction market traders
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="mx-auto max-w-3xl px-4 mb-10">
        <div className="grid grid-cols-3 divide-x divide-[#30363d] rounded-xl border border-[#30363d] bg-[#161b22]">
          {[
            { label: "Categories", value: CATEGORIES.length },
            { label: "Tools Listed", value: tools.length },
            { label: "Featured", value: featuredCount },
          ].map(({ label, value }) => (
            <div key={label} className="flex flex-col items-center py-5">
              <span className="text-2xl font-bold text-white sm:text-3xl">{value}</span>
              <span className="mt-1 text-xs text-gray-500 sm:text-sm">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive search + filter + grid */}
      <section className="mx-auto max-w-7xl pb-20">
        <Suspense fallback={<div className="text-center text-gray-500 py-20">Loading tools...</div>}>
          <HomeClient tools={tools} initialCategory={initialCategory} />
        </Suspense>
      </section>
    </div>
  );
}
