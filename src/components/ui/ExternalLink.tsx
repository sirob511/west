import type { ComponentProps } from "react";

type ExternalLinkProps = ComponentProps<"a"> & {
  /** Use for repeated photo credits and source citations, not action links. */
  compact?: boolean;
};

const externalWarning = "external site, opens in a new tab";

export function ExternalLink({
  rel,
  className,
  children,
  title,
  compact = false,
  "aria-label": ariaLabel,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      {...props}
      className={`external-link ${className ?? ""}`.trim()}
      target="_blank"
      title={title ? `${title} (${externalWarning})` : externalWarning}
      aria-label={ariaLabel ? `${ariaLabel} (${externalWarning})` : undefined}
      rel={[
        ...new Set(`${rel ?? ""} noopener noreferrer`.trim().split(/\s+/)),
      ].join(" ")}
    >
      {children}
      <span className={compact ? "external-link-cue external-link-cue-compact" : "external-link-cue"} aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" focusable="false">
          <path d="M5 3h8v8M13 3 3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="sr-only"> ({externalWarning})</span>
    </a>
  );
}
