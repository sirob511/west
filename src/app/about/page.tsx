import { pageMetadata } from "@/lib/meta";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Section";
import { Vignette } from "@/components/illustrations/Vignette";
import { site, formatChecked } from "@/data/site";

export const metadata = pageMetadata({
  title: "About This Independent Guide",
  description:
    "WrigleyvilleWest.org is an independent, illustrated visitor guide to Wrigleyville West in Mesa, Arizona. Read how we research and verify facts, how we make the illustrations, and how corrections work.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            An independent <span className="italic text-brick">guidebook</span>
          </>
        }
        crumbs={[{ href: "/about", label: "About" }]}
        lede="WrigleyvilleWest.org is an illustrated visitor guide to the Cubs' spring training neighborhood in Mesa, Arizona, made for travelers planning a stay in the neighborhood."
        art={<Vignette variant="book" />}
      />
      <section className="py-16 sm:py-20">
        <Container className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div className="prose-guide text-lg leading-relaxed">
            <h2 className="display text-3xl font-semibold">
              Why this site exists
            </h2>
            <p className="mt-4">
              This began with the questions a family asks before a Cubs vacation:
              Do we need a car? Where should we stay? Can we watch practice?
              WrigleyvilleWest.org is an independent destination guide and spring
              training experience planner. Wikipedia tells you what Sloan Park is.
              Google Maps tells you where it is. We help you plan how to have an
              amazing Cubs spring training vacation in Wrigleyville West.
            </p>

            <h2
              id="independence"
              className="display mt-12 text-3xl font-semibold"
            >
              Independent, and clear about it
            </h2>
            <p className="mt-4 rounded border-2 border-ink bg-cream p-4 text-base">
              {site.disclosure}
            </p>
            <p>
              We use names like Chicago Cubs, Sloan Park and Cactus League only
              to describe the subject accurately. We use our own destination
              identity, rather than team logos or mascots. Licensed editorial
              photographs may show real stadium signage in context. The
              Wrigleyville West sun mark and wordmark don&rsquo;t represent any
              team or organization. For tickets, official schedules and ballpark
              policies, the club&rsquo;s own website is the authority, and we
              link to it throughout.
            </p>

            <h2 id="standards" className="display mt-12 text-3xl font-semibold">
              How we check facts
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              <li>
                Every fact on the site comes from a source in our public source
                list, which we mostly link right next to the claim.
              </li>
              <li>
                Policies and schedules change. We show which season a policy
                applies to, and the date we last checked it.
              </li>
              <li>
                When sources disagree, as they do on the ballpark&rsquo;s cost
                and acreage, we either explain the difference or leave the
                figure out.
              </li>
              <li>
                We don&rsquo;t predict shade, guarantee player appearances, or
                publish prices the club hasn&rsquo;t published.
              </li>
              <li>
                Our own advice, like autograph etiquette or packing tips, is
                labeled as ours.
              </li>
            </ul>

            <h2
              id="illustrations"
              className="display mt-12 text-3xl font-semibold"
            >
              About the illustrations and maps
            </h2>
            <p className="mt-4">
              The painted baseball and travel objects were created with OpenAI’s
              image generation tool. Real, dated photographs show actual places;
              we do not use invented landscapes or hotel facilities to set
              expectations about the destination. The seating
              diagram is a simplified orientation, not a section-level shade
              prediction. Map geography comes from OpenStreetMap; walking times
              are estimates from its path network. Real photographs are credited
              separately with their creator, source, date and license.
            </p>

            <h2 id="booking" className="display mt-12 text-3xl font-semibold">
              Booking links &amp; editorial choices
            </h2>
            <p className="mt-4">
              We choose places for their usefulness to a trip. If a booking link
              earns us a commission, it is labeled beside the link. Booking
              happens with the provider; compare current rates, inclusions and
              cancellation terms before paying.
            </p>

            <h2
              id="corrections"
              className="display mt-12 text-3xl font-semibold"
            >
              Corrections
            </h2>
            <p className="mt-4">
              If something here is wrong or out of date, we want to know. Tell
              us what&rsquo;s wrong and, if you can, where you saw the correct
              information.{" "}
              {site.contactEmail ? (
                <>
                  Email{" "}
                  <a className="link" href={`mailto:${site.contactEmail}`}>
                    {site.contactEmail}
                  </a>
                  .
                </>
              ) : (
                <>A corrections address will be posted here at launch.</>
              )}
            </p>
          </div>
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="ticket p-5">
              <p className="label text-[0.75rem] text-terracotta">
                Last reviewed
              </p>
              <p className="display mt-1 text-2xl font-semibold">
                {formatChecked(site.lastReviewed)}
              </p>
              <p className="mt-2 text-sm text-ink-soft">
                We review facts before each spring training season, and whenever
                the club updates its schedule or policies.
              </p>
            </div>
            <div className="ticket p-5">
              <p className="label text-[0.75rem] text-terracotta">
                What&rsquo;s next
              </p>
              <p className="mt-2 text-[0.95rem] leading-relaxed">
                The seating guide compares experiences using the club’s general
                guidance. It does not predict shade for individual seats.
              </p>
            </div>
            <ul className="space-y-2">
              <li>
                <Link href="/sources" className="link">
                  Source list →
                </Link>
              </li>
              <li>
                <Link href="/legal" className="link">
                  Privacy, terms &amp; attribution →
                </Link>
              </li>
            </ul>
          </aside>
        </Container>
      </section>
    </>
  );
}
