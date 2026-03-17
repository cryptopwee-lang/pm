import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Prediction Market Ecosystem — Tools, Apps & Resources",
    template: "%s | Prediction Market Ecosystem",
  },
  description:
    "The ultimate directory of tools, apps, and resources for prediction market traders and researchers. Covering Polymarket, Kalshi, Manifold, Opinion, Metaculus, and more.",
  keywords: ["prediction markets", "Polymarket", "Kalshi", "Manifold", "Metaculus", "trading tools"],
  openGraph: {
    title: "Prediction Market Ecosystem",
    description:
      "The ultimate directory of tools, apps & resources for prediction market traders.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0d1117] text-[#e6edf3] antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
