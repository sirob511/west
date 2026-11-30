import { pageMetadata } from "@/lib/meta";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Section";
import { site, formatChecked } from "@/data/site";

export const metadata = pageMetadata({
  title: "Privacy, Terms & Attribution",
  description:
    "Privacy notice, terms of use, trademark notice and data attribution for WrigleyvilleWest.org.",
  path: "/legal",
});

export default function LegalPage() {
  return (
    <>
      <PageHero
        eyebrow="The fine print"
        title="Privacy, terms & attribution"
        crumbs={[{ href: "/legal", label: "Privacy & legal" }]}
        lede={`Plain-language notices for WrigleyvilleWest.org. Last updated ${formatChecked(site.lastReviewed)}.`}
      />
      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <div className="prose-guide text-lg leading-relaxed">
            <h2 id="privacy" className="display text-3xl font-semibold">
              Privacy
            </h2>
            <p className="mt-4">
              This site has no accounts, sign-ups, comments or sign-up forms. We
              don&rsquo;t set cookies, and we don&rsquo;t sell or share personal
              information.
            </p>
            <p>
              The trip planner stores your dates, travel preferences and selected
              experiences in this browser’s local storage. It does not create an
              account or a booking. Clearing this site’s browser data removes the
              saved plan. Shared trip links contain those choices in the URL;
              anyone you send the link to can read them. The server and hosting
              provider receive the URL when a shared link is opened.
            </p>
            <p>
              The site is hosted on <strong>Vercel</strong>, and we use{" "}
              <strong>Vercel Web Analytics</strong> to count page views and see
              which pages are useful. According to Vercel, Web Analytics
              doesn&rsquo;t use third-party cookies. It recognizes a visit by a
              hash created from the incoming request, and that hash is discarded
              after 24 hours. We see only totals, like pages viewed, referring
              sites, country, and device or browser type. Like any web host,
              Vercel processes standard request information, such as IP
              addresses, to deliver the site and keep it secure. See{" "}
              <a rel="noopener noreferrer" target="_blank" href="https://vercel.com/docs/analytics/privacy-policy">
                Vercel&rsquo;s Web Analytics privacy notes
              </a>
              .
            </p>
            <p>
              Fonts are served from this site&rsquo;s own domain, so loading a
              page doesn&rsquo;t send your information to a font provider. The
              maps are static images we built ourselves, so no third-party map
              service sees your visit either.
            </p>
            <p>
              When you follow a link to another site, such as the club&rsquo;s
              ticket page, that site&rsquo;s own privacy practices apply.
            </p>

            <h2
              id="affiliate-links"
              className="display mt-12 text-3xl font-semibold"
            >
              Booking &amp; affiliate links
            </h2>
            <p className="mt-4">
              Links labeled as affiliate links may earn this guide a commission
              if you book. The provider handles your booking and payment. Its
              terms, prices, cancellation rules and privacy practices apply. We
              do not collect booking or payment details on this site.
            </p>

            <h2 id="terms" className="display mt-12 text-3xl font-semibold">
              Terms of use
            </h2>
            <p className="mt-4">
              This site gives general visitor information, provided as-is. We
              work hard to keep it accurate, but schedules, policies, prices,
              hours and access change, sometimes without notice. Always confirm
              with the official source before you make plans or buy anything. We
              aren&rsquo;t responsible for decisions made on the basis of this
              site, or for the content of sites we link to.
            </p>
            <p>
              Walking and driving times are estimates. Maps show general
              geography and are not for precise navigation. Illustrations marked
              &ldquo;not to scale&rdquo; are artistic interpretations.
            </p>

            <h2
              id="trademarks"
              className="display mt-12 text-3xl font-semibold"
            >
              Trademarks &amp; independence
            </h2>
            <p className="mt-4">{site.disclosure}</p>
            <p>
              Team names, ballpark names and other names on this site belong to
              their owners. We use them only to identify the subject we&rsquo;re
              writing about, and that use doesn&rsquo;t imply any sponsorship or
              endorsement. Our header and site identity use original branding.
              Editorial photographs may show actual signs and marks as part of
              documenting the destination.
            </p>

            <h2
              id="attribution"
              className="display mt-12 text-3xl font-semibold"
            >
              Data attribution
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              <li>
                Map geometry and place coordinates: ©{" "}
                <a rel="noopener noreferrer" target="_blank" href="https://www.openstreetmap.org/copyright">
                  OpenStreetMap contributors
                </a>
                , available under the Open Database License (ODbL). Our maps are
                Produced Works made from that data.
              </li>
              <li>
                Drive-time estimates were calculated with the{" "}
                <a rel="noopener noreferrer" target="_blank" href="https://project-osrm.org/">OSRM</a> routing engine on
                OpenStreetMap data.
              </li>
              <li>
                Spring training schedule facts (dates, opponents and venues)
                come from MLB&rsquo;s public schedule data and club
                announcements.
              </li>
              <li>
                Fonts: Fraunces and DM Sans, used under the SIL Open Font
                License.
              </li>
            </ul>
            <p>
              The destination illustrations were generated for this guide with
              OpenAI’s image generation tool. The sun mark and wordmark are
              original site branding. Licensed photographs retain their own
              licenses; see the credits on each image and the sources page.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
