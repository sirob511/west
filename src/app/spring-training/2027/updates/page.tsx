import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { JsonLd } from "@/components/ui/JsonLd";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { springStatus } from "@/data/spring-status";
import { site } from "@/data/site";

export const metadata = pageMetadata({
  title: "Is 2027 Spring Training Happening? MLB Lockout Updates",
  description: "2027 spring training is still scheduled, but MLB’s lockout creates uncertainty. Latest verified status, Cubs dates and what it means for a Sloan Park visit. Updated Dec. 2, 2026.",
  path: springStatus.path,
});
const questions = [
  { q: "Has 2027 spring training been canceled?", a: "Not in the announcements reviewed on December 2, 2026. MLB says it is planning for an on-time start. That is the league’s current position, not a guarantee that negotiations will finish in time." },
  { q: "Is this a baseball strike or a lockout?", a: "The current stoppage is an owners’ lockout, which began December 2, 2026. A strike is initiated by players. Either type of prolonged work stoppage can affect the baseball schedule." },
  { q: "When are the Cubs scheduled to start spring training?", a: "Their first scheduled game is February 19, 2027, at the Athletics in Mesa. Their Sloan Park home opener is February 20 against the Cincinnati Reds. Both dates remain subject to change." },
  { q: "Can I still book a spring training trip?", a: "You can plan a trip around the published schedule, but consider changeable flights and refundable rooms. Check each provider’s cancellation deadline. A game change does not automatically change a separate hotel or flight booking." },
  { q: "Does the lockout mean I can watch practice instead?", a: "Do not count on that as a substitute for a game. Public workouts depend on the club’s current arrangements; 2027 practice times are not posted yet. Check the official daily workout information before visiting." },
];
export default function SpringUpdatesPage() {
  return (
    <article className="guide-wrap field-guide updates-page">
      <header className="guide-opening">
        <p className="eyebrow">2027 spring training · Latest verified update</p>
        <h1>Is spring training happening in 2027?</h1>
        <p className="update-byline">By Wrigleyville West · Checked <time dateTime={springStatus.checked}>{springStatus.checkedLabel}</time></p>
      </header>
      <section className="status-answer" aria-labelledby="current-status">
        <p className="eyebrow">The current answer</p>
        <h2 id="current-status">{springStatus.headline}</h2>
        <p>{springStatus.summary} <ExternalLink href={springStatus.sources.outlook}>MLB’s current outlook</ExternalLink>.</p>
      </section>
      <div className="update-columns">
        <section className="news-updates" aria-labelledby="latest-news">
          <h2 id="latest-news">What has changed?</h2>
          <article>
            <time dateTime="2026-12-02">December 2, 2026</time>
            <h3>The owners’ lockout has begun.</h3>
            <p>MLB and the players’ union did not agree on a new labor deal before the previous agreement expired. The owners have locked out players, with a salary cap among the major points of disagreement.</p>
            <p className="update-source"><ExternalLink href={springStatus.sources.announcement}>MLB announcement</ExternalLink> · <ExternalLink href={springStatus.sources.reporting}>Associated Press reporting</ExternalLink></p>
          </article>
          <article>
            <time dateTime="2026-12-02">December 2, 2026</time>
            <h3>Spring dates remain on the calendar.</h3>
            <p>MLB says it is working toward an on-time spring training and a full season. No spring game cancellations were announced in the sources reviewed for this update.</p>
            <p className="update-source"><ExternalLink href={springStatus.sources.outlook}>MLB’s lockout FAQ</ExternalLink></p>
          </article>
          <article>
            <time dateTime="2026-09-04">September 4, 2026</time>
            <h3>The 2027 schedule was published.</h3>
            <p>Spring training games are scheduled to begin February 19. The Cubs open on the road in Mesa, then host the Reds at Sloan Park the following day.</p>
            <p className="update-source"><ExternalLink href={springStatus.sources.schedule}>MLB schedule announcement</ExternalLink> · <Link href="/spring-training/2027">Cubs game dates</Link></p>
          </article>
        </section>
        <aside className="updates-dates">
          <h2>The dates to know</h2>
          <dl>
            <div><dt>First scheduled Cubs game</dt><dd><strong>Friday, February 19</strong><span>Cubs at Athletics · Hohokam Stadium</span></dd></div>
            <div><dt>First scheduled home game</dt><dd><strong>Saturday, February 20</strong><span>Cubs vs. Reds · Sloan Park</span></dd></div>
          </dl>
          <p>2027 dates are subject to change.</p>
          <Link href="/spring-training/2027" className="text-link">See the full Cubs schedule</Link>
          <div className="updates-advice"><h3>Before you book</h3><p>Check cancellation terms for rooms, flights, and tickets separately. Prefer options you can change while the start date is uncertain.</p></div>
        </aside>
      </div>
      <section className="guide-details" aria-labelledby="status-questions"><h2 id="status-questions">What this means for your visit</h2>{questions.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>
      <nav className="related-reading" aria-label="Useful guides"><Link href="/where-to-stay">Hotels near Sloan Park</Link><Link href="/do-you-need-a-car">Do you need a rental car?</Link><Link href="/watch-practice">Watching Cubs practice</Link></nav>
      <p className="guide-sources">This is a dated editorial update, checked against the sources linked above. The date changes when the reporting is reviewed. Game dates, tickets, and public access remain subject to the club’s announcements.</p>
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "Article", headline: "Is 2027 spring training happening? MLB lockout updates", description: springStatus.summary, datePublished: springStatus.checked, dateModified: springStatus.checked, author: { "@type": "Organization", name: site.name, url: site.url + "/about" }, publisher: { "@type": "Organization", name: site.name, url: site.url }, mainEntityOfPage: site.url + springStatus.path, image: site.url + "/og/wrigleyville-west.png", citation: Object.values(springStatus.sources) },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: questions.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      ]} />
    </article>
  );
}
