import Image from "next/image";
import { pageMetadata } from "@/lib/meta";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata = pageMetadata({ path: "/about" });

export default function AboutPage() {
  return (
    <div className="guide-wrap field-guide">
      <header className="guide-opening">
        <h1>How we research this guide</h1>
        <p>Independent advice for visiting Sloan Park and the surrounding neighborhood.</p>
      </header>
      <div className="prose-guide max-w-3xl leading-relaxed">
        <section id="independence">
          <h2 className="display text-2xl font-semibold">Independence</h2>
          <p className="mt-3">{site.disclosure}</p>
          <p>The club’s website is the authority for tickets, schedules and ballpark policies.</p>
          <p id="project-credit">Built and maintained by <a className="link" href="https://oddlogicstudio.com/">Odd Logic Studio</a>, part of <a className="link" href="https://oddlogic.ai/">Odd Logic</a>.</p>
          <div className="mt-5 text-sm">
            <p>We use Website X-Ray to check the guide’s speed and accessibility.</p>
            <Link className="mt-3 block w-fit" href="https://websitexray.com/analyze/wrigleyvillewest.org#website-xray-badge" target="_blank" rel="noopener" aria-label="Website X-Ray Certified. View the latest report for wrigleyvillewest.org (opens in a new tab)"><Image src="/website-xray-certified.svg" width={126} height={36} unoptimized alt="Website X-Ray Certified" /></Link>
          </div>
        </section>
        <section id="standards" className="mt-8">
          <h2 className="display text-2xl font-semibold">Sources &amp; corrections</h2>
          <p className="mt-3">We link sources beside factual claims, identify the season for policies and prices, and label estimates and editorial recommendations.</p>
          <p><Link href="/sources" className="link">Source list</Link></p>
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
