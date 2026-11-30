import Link from "next/link";
import type { ReactNode } from "react";
type Props = {
  eyebrow: string;
  title: ReactNode;
  lede: ReactNode;
  crumbs?: { href: string; label: string }[];
  art?: ReactNode;
  children?: ReactNode;
};
/** A compact introduction, leaving the first screen for the guide itself. */
export function PageHero({
  eyebrow,
  title,
  lede,
  crumbs = [],
  children,
}: Props) {
  return (
    <header className="page-intro guide-wrap">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link href="/">The guide</Link>
        {crumbs.map((c) => (
          <span key={c.href}>
            {" "}
            / <Link href={c.href}>{c.label}</Link>
          </span>
        ))}
      </nav>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <div className="intro-lede">{lede}</div>
      {children}
    </header>
  );
}
