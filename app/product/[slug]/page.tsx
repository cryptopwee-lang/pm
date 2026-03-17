import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { tools } from "@/data/tools";
import PlatformBadge from "@/components/PlatformBadge";
import CategoryBadge from "@/components/CategoryBadge";
import FAQAccordion from "@/components/FAQAccordion";
import ToolCard from "@/components/ToolCard";

interface ProductPageProps {
  params: { slug: string };
}

/** Generate static params for all tool slugs */
export async function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

/** Unique meta tags per tool for SEO */
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const tool = tools.find((t) => t.slug === params.slug);
  if (!tool) return {};
  return {
    title: `${tool.name} — ${tool.tagline}`,
    description: tool.description,
    openGraph: {
      title: `${tool.name} — ${tool.tagline}`,
      description: tool.description,
      type: "website",
    },
  };
}

/**
 * Tool detail page showing full description, features, FAQ, and related tools.
 */
export default function ProductPage({ params }: ProductPageProps) {
  const tool = tools.find((t) => t.slug === params.slug);
  if (!tool) notFound();

  // Related tools: same category or platform, excluding current tool
  const related = tools
    .filter(
      (t) =>
        t.id !== tool.id &&
        (t.categories.some((c) => tool.categories.includes(c)) ||
          t.platforms.some((p) => tool.platforms.includes(p)))
    )
    .slice(0, 3);

  const paragraphs = tool.longDescription.split("\n\n");

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm text-gray-500">
        <Link href="/" className="hover:text-violet-300 transition-colors">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-300">{tool.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <div className="flex items-start gap-4 mb-4">
          {/* Logo placeholder */}
          <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl bg-[#21262d] text-2xl font-bold text-violet-400 border border-[#30363d]">
            {tool.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="text-2xl font-bold text-white sm:text-3xl">{tool.name}</h1>
              {tool.featured && (
                <span className="inline-flex items-center rounded-full bg-violet-500/20 px-2 py-0.5 text-xs font-semibold text-violet-300 border border-violet-500/30">
                  ⭐ Featured
                </span>
              )}
            </div>
            <p className="text-gray-400">{tool.tagline}</p>
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tool.categories.map((cat) => (
            <CategoryBadge key={cat} category={cat} size="md" />
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          {tool.platforms.map((p) => (
            <PlatformBadge key={p} platform={p} size="md" />
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap gap-3">
          <a
            href={tool.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-violet-500 transition-colors"
          >
            Visit Website
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          {tool.twitterHandle && (
            <a
              href={`https://twitter.com/${tool.twitterHandle.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#30363d] px-6 py-2.5 text-sm font-medium text-gray-300 hover:border-violet-500/50 hover:text-white transition-colors"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.733-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              {tool.twitterHandle}
            </a>
          )}
        </div>
      </div>

      {/* Main content grid */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left: description + FAQ */}
        <div className="lg:col-span-2 space-y-10">
          {/* Full description */}
          <section>
            <h2 className="mb-4 text-lg font-semibold text-white">About</h2>
            <div className="space-y-4">
              {paragraphs.map((para, i) => (
                <p key={i} className="text-sm leading-relaxed text-gray-400">
                  {para}
                </p>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section>
            <h2 className="mb-4 text-lg font-semibold text-white">FAQ</h2>
            <FAQAccordion faqs={tool.faq} />
          </section>
        </div>

        {/* Right: features sidebar */}
        <div className="space-y-6">
          <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-5">
            <h3 className="mb-4 text-sm font-semibold text-white">Key Features</h3>
            <ul className="space-y-3">
              {tool.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-400">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-violet-500/20 text-violet-400 text-xs font-bold">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Quick info */}
          <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-5">
            <h3 className="mb-4 text-sm font-semibold text-white">Platforms</h3>
            <div className="flex flex-wrap gap-1.5">
              {tool.platforms.map((p) => (
                <PlatformBadge key={p} platform={p} />
              ))}
            </div>
          </div>

          {tool.twitterHandle && (
            <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-5">
              <h3 className="mb-3 text-sm font-semibold text-white">Team</h3>
              <a
                href={`https://twitter.com/${tool.twitterHandle.replace("@", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-violet-300 transition-colors"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.733-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                {tool.twitterHandle}
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Related tools */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-xl font-semibold text-white">Related Tools</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => (
              <ToolCard key={t.id} tool={t} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
