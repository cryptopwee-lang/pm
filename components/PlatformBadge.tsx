import { Platform, PLATFORM_COLORS } from "@/data/tools";

interface PlatformBadgeProps {
  platform: Platform;
  size?: "sm" | "md";
}

/**
 * Colored pill badge for each prediction market platform.
 * Each platform has a unique color defined in PLATFORM_COLORS.
 */
export default function PlatformBadge({ platform, size = "sm" }: PlatformBadgeProps) {
  const colorClass = PLATFORM_COLORS[platform];
  const sizeClass = size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-3 py-1";

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium ${colorClass} ${sizeClass}`}
    >
      {platform}
    </span>
  );
}
