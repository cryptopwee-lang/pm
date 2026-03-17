import Link from "next/link";

/**
 * Sticky top navigation bar with logo, Submit Tool CTA, and Twitter/X link.
 */
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#30363d] bg-[#0d1117]/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white font-bold text-sm">
            PM
          </div>
          <span className="text-sm font-semibold text-white hidden sm:block group-hover:text-violet-300 transition-colors">
            Prediction Market Ecosystem
          </span>
          <span className="text-sm font-semibold text-white sm:hidden group-hover:text-violet-300 transition-colors">
            PM Ecosystem
          </span>
        </Link>

        {/* Right-side actions */}
        <div className="flex items-center gap-3">
          {/* Twitter/X link */}
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#30363d] text-gray-400 hover:border-violet-500/50 hover:text-white transition-colors"
            aria-label="Follow on X/Twitter"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.733-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

          {/* Submit Tool CTA */}
          <Link
            href="/submit"
            className="rounded-lg bg-violet-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-violet-500 transition-colors"
          >
            Submit Tool
          </Link>
        </div>
      </div>
    </header>
  );
}
