import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { site, formatChecked } from "@/data/site";

const groups = [
  {
    title: "Explore",
    links: [
      { href: "/neighborhood", label: "Neighborhood map" },
      { href: "/sloan-park", label: "Sloan Park guide" },
      { href: "/history", label: "History" },
    ],
  },
  {
    title: "Spring training",
    links: [
      { href: "/spring-training", label: "Fan guide" },
      { href: "/spring-training/2027", label: "2027 schedule" },
      { href: "/spring-training#practices", label: "Watching practice" },
    ],
  },
  {
    title: "Plan",
    links: [
      { href: "/plan-your-visit", label: "Plan your visit" },
      { href: "/plan-your-visit#getting-here", label: "Getting here" },
      { href: "/plan-your-visit#stay", label: "Where to stay" },
    ],
  },
  {
    title: "This site",
    links: [
      { href: "/about", label: "About" },
      { href: "/sources", label: "Sources" },
      { href: "/legal", label: "Privacy & legal" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer role="contentinfo" className="mt-24 bg-navy text-paper">
      <div className="stitch-line opacity-80" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Wordmark tone="paper" size="lg" />
            <p className="display mt-5 text-2xl italic text-sunset">{site.tagline}</p>
            <p className="mt-6 max-w-md rounded border border-paper/30 p-4 text-[0.95rem] leading-relaxed text-paper/90">
              <strong className="label mb-1 block text-sunset">Independent guide</strong>
              {site.disclosure}
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {groups.map((g) => (
              <div key={g.title}>
                <h2 className="eyebrow text-sunset">{g.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-paper/90 underline-offset-4 hover:text-paper hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-paper/20 pt-6 text-sm text-paper/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Facts last reviewed {formatChecked(site.lastReviewed)}. Policies and schedules change, so confirm with official sources before you go.
          </p>
          <p>
            Map data ©{" "}
            <a className="underline hover:text-paper" href="https://www.openstreetmap.org/copyright">
              OpenStreetMap contributors
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
