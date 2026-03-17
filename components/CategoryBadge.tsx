import { Category, CATEGORY_COLORS } from "@/data/tools";

interface CategoryBadgeProps {
  category: Category;
  size?: "sm" | "md";
}

/**
 * Pill badge for tool categories (Analytics, Trading Bots, etc.)
 */
export default function CategoryBadge({ category, size = "sm" }: CategoryBadgeProps) {
  const colorClass = CATEGORY_COLORS[category];
  const sizeClass = size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-3 py-1";

  return (
    <span className={`inline-flex items-center rounded-full font-medium ${colorClass} ${sizeClass}`}>
      {category}
    </span>
  );
}
