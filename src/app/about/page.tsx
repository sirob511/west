import { pageMetadata } from "@/lib/meta";
import Link from "next/link";
import { site, formatChecked } from "@/data/site";

export const metadata = pageMetadata({
  title: "About This Independent Guide",
  description:
    "WrigleyvilleWest.org is an independent, illustrated visitor guide to Wrigleyville West in Mesa, Arizona. Read how we research and verify facts, how we make the illustrations, and how corrections work.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="guide-wrap field-guide">
      <header className="guide-opening">
        <h1>About this guide</h1>
        <p>Independent advice for visiting Sloan Park and the surrounding neighborhood.</p>
      </header>
      <div className="prose-guide max-w-3xl leading-relaxed">
        <section id="independence">
          <h2 className="display text-2xl font-semibold">Independence</h2>
          <p className="mt-3">{site.disclosure}</p>
          <p>The club’s website is the authority for tickets, schedules and ballpark policies.</p>
        </section>
        <section id="standards" className="mt-8">
          <h2 className="display text-2xl font-semibold">Sources &amp; corrections</h2>
          <p className="mt-3">We link sources beside factual claims and identify the season for policies and prices. Estimates and editorial recommendations are labeled. We do not guarantee shade, player appearances or access.</p>
          <p><Link href="/sources" className="link">Source list</Link> · Reviewed {formatChecked(site.lastReviewed)}</p>
          <span id="corrections" />
          {site.contactEmail && <p>Send corrections and supporting sources to <a className="link" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.</p>}
        </section>
        <section id="illustrations" className="mt-8">
          <h2 className="display text-2xl font-semibold">Illustrations, maps &amp; photographs</h2>
          <p className="mt-3">Watercolor illustrations were created with OpenAI’s image generation tool. Map geography comes from OpenStreetMap; walking times are estimates. The seating diagram is schematic and does not predict shade for individual seats.</p>
          <p>Photographs show actual places and carry their creator, date, source and license. Team signs visible in photographs are part of the setting, not our branding.</p>
        </section>
        <section id="booking" className="mt-8">
          <h2 className="display text-2xl font-semibold">Booking links</h2>
          <p className="mt-3">We choose places for their usefulness to visitors. Links that earn a commission are labeled. Booking takes place with the provider; check current rates, inclusions and cancellation terms.</p>
        </section>
        <p className="mt-8"><Link href="/legal" className="link">Privacy, terms &amp; attribution</Link></p>
      </div>
    </div>
  );
}
