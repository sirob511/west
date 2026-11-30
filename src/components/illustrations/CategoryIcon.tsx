import type { Category } from "@/lib/places";

// Small spot icons in one consistent style: 2px ink outlines, flat palette fills.
export function CategoryIcon({ category, className = "h-6 w-6" }: { category: Category; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (category) {
    case "ballpark":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path d="M12 21 L3 12 Q 12 2 21 12 Z" {...common} />
          <path d="M12 17 L9 14 L12 11 L15 14 Z" {...common} />
        </svg>
      );
    case "practice":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <circle cx="12" cy="12" r="8" {...common} />
          <path d="M6.5 6.5 Q 10 12 6.5 17.5 M17.5 6.5 Q 14 12 17.5 17.5" {...common} />
        </svg>
      );
    case "hotel":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path d="M4 21 V7 L12 3 L20 7 V21 Z" {...common} />
          <path d="M8 10h2M14 10h2M8 14h2M14 14h2M10 21v-3h4v3" {...common} />
        </svg>
      );
    case "park":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path d="M12 21 V9 M12 9 Q 7 9 7 5 M12 9 Q 17 9 17 5 M12 13 h-4 M12 11 h4" {...common} />
          <path d="M3 21 h18" {...common} />
        </svg>
      );
    case "shopping":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path d="M5 8 h14 l-1.5 13 h-11 Z" {...common} />
          <path d="M9 8 V6 a3 3 0 0 1 6 0 V8" {...common} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path d="M12 21 s-7 -6.5 -7 -11 a7 7 0 0 1 14 0 c0 4.5 -7 11 -7 11 Z" {...common} />
          <circle cx="12" cy="10" r="2.5" {...common} />
        </svg>
      );
  }
}
