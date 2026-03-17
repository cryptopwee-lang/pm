import Link from "next/link";
import { CATEGORIES } from "@/data/tools";

/**
 * Site footer with description, category navigation, and social links.
 */
export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#30363d] bg-[#161b22]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white font-bold text-sm">
                PM
              </div>
              <span className="font-semibold text-white">Prediction Market Ecosystem</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              The ultimate directory of tools, apps, and resources for prediction market traders and researchers.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Twitter/X"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.733-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Categories</h3>
            <ul className="space-y-2">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/category/${cat.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm text-gray-400 hover:text-violet-300 transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">More</h3>
            <ul className="space-y-2">
              {CATEGORIES.slice(5).map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/category/${cat.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm text-gray-400 hover:text-violet-300 transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/submit" className="text-sm text-gray-400 hover:text-violet-300 transition-colors">
                  Submit a Tool
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#30363d] pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Prediction Market Ecosystem. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
