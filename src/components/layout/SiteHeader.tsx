import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { nav } from "@/data/site";
import { MobileMenu } from "./MobileMenu";

export function SiteHeader() {
  return (
    <header role="banner" className="sticky top-0 z-40 border-b-2 border-ink bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <Link href="/" className="shrink-0">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="label rounded px-3 py-2 text-[0.85rem] text-ink transition-colors hover:bg-sand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="ml-2">
              <Link
                href="/spring-training/2027"
                className="label inline-flex items-center gap-2 rounded border-2 border-ink bg-sunset px-3 py-1.5 text-[0.85rem] text-ink shadow-[var(--shadow-print-sm)] hover:bg-peach"
              >
                2027 Schedule
              </Link>
            </li>
          </ul>
        </nav>

        <MobileMenu
          summary={
            <summary
            className="label flex min-h-11 cursor-pointer items-center gap-2 rounded border-2 border-ink bg-paper px-3 py-2 text-ink shadow-[var(--shadow-print-sm)]"
          >
            <svg viewBox="0 0 20 14" className="h-3.5 w-5" aria-hidden>
              <path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="2" />
            </svg>
            Menu
          </summary>
          }
        >
          <nav
            aria-label="Main"
            className="absolute right-0 top-[calc(100%+0.6rem)] w-[min(20rem,calc(100vw-2rem))] rounded border-2 border-ink bg-paper p-2 shadow-[var(--shadow-print)]"
          >
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="display block rounded px-3 py-3 text-xl hover:bg-sand">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="mt-1 border-t-2 border-dashed border-sand-deep pt-2">
                <Link href="/spring-training/2027" className="label block rounded bg-sunset px-3 py-3 text-ink">
                  2027 Spring Schedule →
                </Link>
              </li>
            </ul>
          </nav>
        </MobileMenu>
      </div>
    </header>
  );
}
