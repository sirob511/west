import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { ExperienceCards } from "@/components/guide/ExperienceCards";
import { HomeOpener } from "@/components/guide/HomeOpener";
import { OrientationMap } from "@/components/guide/OrientationMap";

export const metadata = pageMetadata({
  title: "An Illustrated Guide to Cubs Spring Training",
  description: "Watch the Cubs, explore the practice fields, try for an autograph and stay near Sloan Park. An independent illustrated guide to spring training in Mesa, Arizona.",
  path: "/",
});
export default function Home() {
  return (
    <div className="guide-wrap illustrated-home">
      <HomeOpener />
      <h1 className="sr-only">Things to do at Cubs spring training</h1>
      <section className="home-experiences" aria-label="Things to do">
        <ExperienceCards headingLevel={2} eager />
      </section>
      <section className="home-area" aria-labelledby="home-area-title">
        <div className="compact-section-heading">
          <h2 id="home-area-title"><Link href="/neighborhood">Around Sloan Park →</Link></h2>
        </div>
        <OrientationMap compact headingLevel={3} />
      </section>
      <nav className="guide-reading-list" aria-label="More useful guides">
        <Link href="/do-you-need-a-car">Do you need a rental car?</Link>
        <Link href="/beyond-baseball">Riverview Park</Link>
        <Link href="/spring-training-with-a-dog">Visiting with your dog</Link>
      </nav>
    </div>
  );
}
