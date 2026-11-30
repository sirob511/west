// Original Wrigleyville West mark: a desert sun setting behind a mesa, crossed by a
// baseball-stitch horizon. Deliberately unlike any team logo (no letters, no bullseye).
type Props = { className?: string; title?: string };

export function Badge({ className, title }: Props) {
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <defs>
        <clipPath id="ww-badge-clip">
          <circle cx="32" cy="32" r="29" />
        </clipPath>
      </defs>
      <circle cx="32" cy="32" r="31" fill="#22252b" />
      <g clipPath="url(#ww-badge-clip)">
        <rect width="64" height="64" fill="#f6c99b" />
        <rect y="22" width="64" height="12" fill="#f2b05e" />
        <circle cx="32" cy="36" r="13" fill="#fbf4e4" />
        <path d="M0 40 L10 33 L16 35 L22 27 L30 27 L33 31 L41 30 L47 35 L54 32 L64 38 V64 H0Z" fill="#a9452a" />
        <path d="M0 46 L14 41 L26 44 L40 40 L52 43 L64 41 V64 H0Z" fill="#8e2f24" />
        <rect y="47" width="64" height="17" fill="#3d5a40" />
        {/* stitch horizon */}
        <path d="M2 47.5 H62" stroke="#fbf4e4" strokeWidth="1.2" />
        <g stroke="#fbf4e4" strokeWidth="1.3" strokeLinecap="round">
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M${7 + i * 6.2} 45.4 l2 2.1 l-2 2.1`} fill="none" />
          ))}
        </g>
        {/* saguaro */}
        <path
          d="M45 47 V34.5 a1.6 1.6 0 0 1 3.2 0 V47 M45 41 h-2.4 a1 1 0 0 1 -1 -1 v-3.4 a1.1 1.1 0 0 1 2.2 0 v2.3 h1.2 M48.2 39.5 h2.2 a.9 .9 0 0 0 .9 -.9 v-2.8 a1.1 1.1 0 0 1 2.2 0 v3.6 a1.6 1.6 0 0 1 -1.6 1.6 h-3.7"
          fill="#22252b"
        />
      </g>
      <circle cx="32" cy="32" r="29" fill="none" stroke="#fbf4e4" strokeWidth="1.2" />
    </svg>
  );
}
