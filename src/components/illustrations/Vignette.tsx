// Arched "postcard window" vignettes used on interior page mastheads.
// Same palette, line weight and flat-band treatment as the hero panorama.
type Variant = "ballpark" | "map" | "calendar" | "suitcase" | "book" | "desert";

export function Vignette({ variant, className = "w-full max-w-sm ml-auto" }: { variant: Variant; className?: string }) {
  const clip = `vig-${variant}`;
  return (
    <svg viewBox="0 0 320 380" className={className} aria-hidden>
      <defs>
        <clipPath id={clip}>
          <path d="M20 370 V160 A140 140 0 0 1 300 160 V370 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="320" height="380" fill="#f7ddb5" />
        <rect y="120" width="320" height="50" fill="#f5cf9d" />
        <rect y="160" width="320" height="40" fill="#f3bf83" />
        <circle cx="210" cy="200" r="52" fill="#fdf0d2" />
        <path d="M0 220 L40 196 L80 206 L120 176 L160 190 L200 168 L250 196 L290 186 L320 200 V380 H0Z" fill="#dba07c" />
        <path d="M0 246 L60 226 L110 236 L170 214 L230 232 L280 222 L320 236 V380 H0Z" fill="#b9694a" />
        <rect y="262" width="320" height="120" fill="#e6c48c" />
        {variant === "ballpark" && (
          <g>
            <path d="M160 372 L30 300 Q 160 250 290 300 Z" fill="#6f9a57" />
            <path d="M160 372 L100 330 Q 160 300 220 330 Z" fill="#c98a5e" />
            <path d="M160 352 L135 334 L160 318 L185 334 Z" fill="#6f9a57" />
            <rect x="140" y="250" width="40" height="22" fill="#2f5a3d" stroke="#1d3a27" strokeWidth="2" />
            <circle cx="160" cy="243" r="7" fill="#fbf4e4" stroke="#1d3a27" strokeWidth="2" />
            <path d="M40 300 V200 M280 300 V200" stroke="#2a3440" strokeWidth="4" />
            <rect x="26" y="188" width="28" height="12" fill="#2a3440" />
            <rect x="266" y="188" width="28" height="12" fill="#2a3440" />
          </g>
        )}
        {variant === "map" && (
          <g>
            <path d="M60 360 L60 280 L120 262 L190 284 L260 266 L260 346 L190 364 L120 342 Z" fill="#fbf4e4" stroke="#22252b" strokeWidth="3" strokeLinejoin="round" />
            <path d="M120 262 V342 M190 284 V364" stroke="#22252b" strokeWidth="2" />
            <path d="M75 330 Q 120 300 160 320 T 245 300" stroke="#a9452a" strokeWidth="3" fill="none" strokeDasharray="6 5" />
            <circle cx="160" cy="318" r="7" fill="#8e2f24" stroke="#22252b" strokeWidth="2" />
            <ellipse cx="220" cy="330" rx="16" ry="9" fill="#7fb6c9" />
          </g>
        )}
        {variant === "calendar" && (
          <g>
            <rect x="80" y="250" width="160" height="120" rx="4" fill="#fbf4e4" stroke="#22252b" strokeWidth="3" />
            <rect x="80" y="250" width="160" height="28" fill="#8e2f24" stroke="#22252b" strokeWidth="3" />
            <path d="M110 240 v22 M210 240 v22" stroke="#22252b" strokeWidth="5" strokeLinecap="round" />
            {Array.from({ length: 12 }).map((_, i) => (
              <rect key={i} x={94 + (i % 4) * 34} y={290 + Math.floor(i / 4) * 24} width="24" height="16" fill={i === 5 ? "#f2b05e" : "#eeddb8"} />
            ))}
            <circle cx="208" cy="322" r="10" fill="none" stroke="#8e2f24" strokeWidth="3" />
          </g>
        )}
        {variant === "suitcase" && (
          <g>
            <rect x="90" y="270" width="140" height="96" rx="8" fill="#a9452a" stroke="#22252b" strokeWidth="3" />
            <path d="M135 270 v-16 a6 6 0 0 1 6 -6 h38 a6 6 0 0 1 6 6 v16" fill="none" stroke="#22252b" strokeWidth="4" />
            <path d="M118 270 V366 M202 270 V366" stroke="#22252b" strokeWidth="3" />
            <rect x="140" y="300" width="40" height="26" fill="#fbf4e4" stroke="#22252b" strokeWidth="2" transform="rotate(-6 160 313)" />
            <circle cx="160" cy="313" r="6" fill="#8e2f24" />
          </g>
        )}
        {variant === "book" && (
          <g>
            <path d="M60 280 Q 110 262 160 280 Q 210 262 260 280 V362 Q 210 344 160 362 Q 110 344 60 362 Z" fill="#fbf4e4" stroke="#22252b" strokeWidth="3" strokeLinejoin="round" />
            <path d="M160 280 V362" stroke="#22252b" strokeWidth="3" />
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M78 ${298 + i * 14} Q 110 ${290 + i * 14} 145 ${298 + i * 14} M175 ${298 + i * 14} Q 210 ${290 + i * 14} 242 ${298 + i * 14}`} stroke="#b9694a" strokeWidth="2" fill="none" />
            ))}
          </g>
        )}
        {variant === "desert" && (
          <g fill="#2f4a35">
            <rect x="150" y="230" width="20" height="140" rx="10" />
            <path d="M150 300 h-26 a8 8 0 0 1 -8 -8 v-36 a8 8 0 0 1 16 0 v26 h18 Z" />
            <path d="M170 280 h22 a8 8 0 0 0 8 -8 v-28 a8 8 0 0 1 16 0 v34 a12 12 0 0 1 -12 12 h-34 Z" />
          </g>
        )}
      </g>
      <path d="M20 370 V160 A140 140 0 0 1 300 160 V370 Z" fill="none" stroke="#22252b" strokeWidth="4" />
      {/* stitched inner border */}
      <path d="M34 360 V162 A126 126 0 0 1 286 162 V360" fill="none" stroke="#8e2f24" strokeWidth="2" strokeDasharray="5 7" opacity="0.6" />
    </svg>
  );
}
