import Link from "next/link";
import type { ReactNode } from "react";
import { StitchMark } from "./Section";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lede: ReactNode;
  crumbs?: { href: string; label: string }[];
  art?: ReactNode;
  children?: ReactNode;
};

/** Interior page masthead: editorial headline over a sand band with an optional spot illustration. */
export function PageHero({ eyebrow, title, lede, crumbs = [], art, children }: Props) {
  return (
    <header className="relative overflow-hidden border-b-2 border-ink bg-sand">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-12 pt-8 sm:px-6 md:grid-cols-[1.6fr_1fr] md:items-end md:pb-14 md:pt-12">
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="label flex flex-wrap items-center gap-1.5 text-[0.75rem] text-ink-soft">
              <li>
                <Link href="/" className="hover:text-ink hover:underline">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.href} className="flex items-center gap-1.5">
                  <span aria-hidden>/</span>
                  <Link href={c.href} className="hover:text-ink hover:underline">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <p className="eyebrow mt-6 flex items-center gap-3 text-terracotta">
            <StitchMark className="text-brick" />
            {eyebrow}
          </p>
          <h1 className="display mt-3 text-[2.75rem] font-semibold text-ink sm:text-6xl lg:text-7xl">{title}</h1>
          <div className="lede mt-5 max-w-2xl">{lede}</div>
          {children}
        </div>
        {art ? <div className="hidden md:block">{art}</div> : null}
      </div>
    </header>
  );
}
