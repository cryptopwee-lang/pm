import { MetadataRoute } from "next";
import { tools, CATEGORIES } from "@/data/tools";

const BASE_URL = "https://predictionmarketecosystem.com";

/**
 * Generates a sitemap.xml covering the homepage, all tool detail pages,
 * all category pages, and the submit page.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const toolUrls: MetadataRoute.Sitemap = tools.map((tool) => ({
    url: `${BASE_URL}/product/${tool.slug}`,
    lastModified: new Date(tool.createdAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const categoryUrls: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${BASE_URL}/category/${cat.toLowerCase().replace(/\s+/g, "-")}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/submit`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...categoryUrls,
    ...toolUrls,
  ];
}
