type Props = { tone?: "ink" | "paper"; size?: "sm" | "lg" };
/** Our own desert sun mark; no team insignia. */
export function Wordmark({ tone = "ink", size = "sm" }: Props) {
  return (
    <span
      className={`wordmark wordmark-${size} ${tone === "paper" ? "wordmark-light" : ""}`}
    >
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="22" cy="22" r="9" />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d="M22 3v5" transform={`rotate(${i * 30} 22 22)`} />
          ))}
        </g>
        <path d="M11 24h22M14 28h16" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <span>
        <strong>
          Wrigleyville <i>West</i>
        </strong>
        <small>An illustrated spring training guide</small>
      </span>
    </span>
  );
}
