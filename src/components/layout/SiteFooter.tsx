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
              An illustrated guide to
              <br />Cubs spring training.
            </p>
          </div>
          <nav aria-label="Footer">
            <div>
              <h2>Explore</h2>
              <Link href="/neighborhood">Around the neighborhood</Link>
              <Link href="/sloan-park">Sloan Park</Link>
              <Link href="/spring-training-with-a-dog">With a dog</Link>
              <Link href="/history">The story of the place</Link>
            </div>
            <div>
              <h2>Good to know</h2>
              <Link href="/watch-practice">Watch Cubs practice</Link>
              <Link href="/do-you-need-a-car">Do you need a rental car?</Link>
              <Link href="/where-to-stay">Places to stay</Link>
              <Link href="/spring-training/2027">2027 game dates</Link>
              <Link href="/spring-training/2027/updates">Spring training status</Link>
            </div>
            <div>
              <h2>The guide</h2>
              <Link href="/about">About & independence</Link>
              <Link href="/sources">Sources & credits</Link>
              <Link href="/legal">Privacy & legal</Link>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>{site.disclosure}</p>
          <span>Mesa, Arizona</span>
        </div>
      </div>
    </footer>
  );
}
