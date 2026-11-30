import type { ReactNode } from "react";

type HeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  as?: "h1" | "h2";
  tone?: "ink" | "paper";
  align?: "left" | "center";
};

export function SectionHeader({ eyebrow, title, intro, id, as = "h2", tone = "ink", align = "left" }: HeaderProps) {
  const H = as;
  const paper = tone === "paper";
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className={`eyebrow flex items-center gap-3 ${align === "center" ? "justify-center" : ""} ${paper ? "text-sunset" : "text-terracotta"}`}>
          <StitchMark className={paper ? "text-sunset" : "text-brick"} />
          {eyebrow}
        </p>
      ) : null}
      <H id={id} className={`display mt-3 text-4xl font-semibold sm:text-5xl ${paper ? "text-paper" : "text-ink"}`}>
        {title}
      </H>
      {intro ? <div className={`lede mt-4 ${paper ? "!text-paper/85" : ""}`}>{intro}</div> : null}
    </div>
  );
}

/** Three baseball-stitch chevrons used as a small typographic ornament. */
export function StitchMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 10" className={`h-2.5 w-8 shrink-0 ${className}`} aria-hidden>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${2 + i * 11} 1.5 l5 3.5 l-5 3.5`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      ))}
    </svg>
  );
}

/** Section divider: a curved row of baseball stitches. */
export function StitchDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`mx-auto flex max-w-7xl items-center gap-4 px-4 sm:px-6 ${className}`} aria-hidden>
      <div className="h-px flex-1 bg-sand-deep" />
      <svg viewBox="0 0 120 24" className="h-5 w-24 text-brick">
        <path d="M4 12 Q 60 -4 116 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="1 0" opacity=".35" />
        {Array.from({ length: 8 }).map((_, i) => {
          const x = 12 + i * 13.5;
          const y = 12 - Math.sin((x / 120) * Math.PI) * 7.5;
          return <path key={i} d={`M${x - 3} ${y - 4} l3 4 l-3 4`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />;
        })}
      </svg>
      <div className="h-px flex-1 bg-sand-deep" />
    </div>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 sm:px-6 ${className}`}>{children}</div>;
}
