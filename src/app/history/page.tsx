import { pageMetadata } from "@/lib/meta";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Section";
import { Vignette } from "@/components/illustrations/Vignette";
import { TimelineFull } from "@/components/history/Timeline";
import { Callout } from "@/components/ui/Sources";

export const metadata = pageMetadata({
  title: "History of Cubs Spring Training in Mesa & Wrigleyville West",
  description:
    "From Catalina Island to Rendezvous Park, HoHoKam and Sloan Park: a sourced timeline of Cubs spring training in Mesa, Arizona, and where the Wrigleyville West name came from.",
  path: "/history",
});

export default function HistoryPage() {
  return (
    <>
      <PageHero
        eyebrow="A little history"
        title={
          <>
            How the Cubs <span className="italic text-brick">came west</span>
          </>
        }
        crumbs={[{ href: "/history", label: "History" }]}
        lede="The Cubs have trained in Mesa on and off since 1952, and every spring since 1979. Wrigleyville West is the newest chapter. Here's the story, with a source for every date."
        art={<Vignette variant="book" />}
      />
      <section className="py-16 sm:py-20">
        <Container className="grid gap-14 lg:grid-cols-[1fr_20rem]">
          <TimelineFull />
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <Callout title="About the name">
              &ldquo;Wrigleyville West&rdquo; started as the Cubs&rsquo; 2010 name for a planned Chicago-themed district next to the new ballpark. That district
              wasn&rsquo;t built as pitched. Today the name is carried by two hotels across from Sloan Park, and it&rsquo;s widely used for the area as a whole. We use
              it the same way.
            </Callout>
            <div className="ticket p-5">
              <p className="label text-[0.75rem] text-terracotta">Three ballparks in Mesa</p>
              <ul className="mt-3 space-y-3 text-[0.95rem]">
                <li>
                  <strong>Rendezvous Park</strong>: the Cubs&rsquo; first Mesa home, from 1952.
                </li>
                <li>
                  <strong>HoHoKam</strong>: from 1979, rebuilt in 1997. The Athletics train there now.
                </li>
                <li>
                  <strong>Sloan Park</strong>: since 2014, the heart of Wrigleyville West.
                </li>
              </ul>
            </div>
            <p className="text-sm text-ink-soft">
              Spotted an error? We&rsquo;d like to fix it. See <Link href="/about#corrections" className="link">corrections</Link>.
            </p>
          </aside>
        </Container>
      </section>
    </>
  );
}
