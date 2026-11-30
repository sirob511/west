import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer role="contentinfo" className="site-footer">
      <div className="guide-wrap">
        <div className="footer-top">
          <div>
            <Wordmark tone="paper" size="lg" />
            <p className="footer-tagline">
              A little baseball.
              <br />A lot of Arizona.
            </p>
          </div>
          <nav aria-label="Footer">
            <div>
              <h2>The destination</h2>
              <Link href="/neighborhood">Around the neighborhood</Link>
              <Link href="/sloan-park">Sloan Park</Link>
              <Link href="/spring-training-with-a-dog">With a dog</Link>
              <Link href="/history">The story of the place</Link>
            </div>
            <div>
              <h2>Your trip</h2>
              <Link href="/my-trip">My saved trip</Link>
              <Link href="/plan-your-visit">Plan your visit</Link>
              <Link href="/where-to-stay">Places to stay</Link>
              <Link href="/spring-training/2027">2027 game dates</Link>
            </div>
            <div>
              <h2>The guide</h2>
              <Link href="/about">About & independence</Link>
              <a href="/downloads/wrigleyville-west-map.pdf" download>Download the area map</a>
              <Link href="/sources">Sources & credits</Link>
              <Link href="/legal">Privacy & legal</Link>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>{site.disclosure}</p>
          <span>Mesa, Arizona · Made for the journey</span>
        </div>
      </div>
    </footer>
  );
}
