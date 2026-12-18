import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { site } from "@/data/site";
import { ExternalLink } from "@/components/ui/ExternalLink";

export function SiteFooter() {
  return (
    <footer role="contentinfo" className="site-footer">
      <div className="guide-wrap">
        <div className="footer-top">
          <div>
            <Wordmark tone="paper" size="lg" />
          </div>
          <nav aria-label="Footer">
            <div>
              <h2>Explore</h2>
              <Link href="/">Home</Link>
              <Link href="/sloan-park">Sloan Park</Link>
              <Link href="/watch-practice">Watch practice</Link>
              <Link href="/autographs">Autographs</Link>
              <Link href="/gear">Cubs gear</Link>
              <Link href="/food-and-drink">Food & drink</Link>
              <Link href="/beyond-baseball">Beyond baseball</Link>
              <Link href="/neighborhood">Wrigleyville West map</Link>
            </div>
            <div>
              <h2>Your visit</h2>
              <Link href="/spring-training/2027">2027 game dates</Link>
              <Link href="/spring-training">Away-game ballparks</Link>
              <Link href="/spring-training/2027/updates">Spring training status</Link>
              <Link href="/where-to-stay">Hotels near Sloan Park</Link>
              <Link href="/do-you-need-a-car">Do I need a rental car?</Link>
              <Link href="/spring-training-with-a-dog">Visiting with your dog</Link>
            </div>
            <div>
              <h2>The guide</h2>
              <Link href="/history">History</Link>
              <Link href="/about">About & independence</Link>
              <Link href="/sources">Sources & credits</Link>
              <Link href="/legal">Privacy & legal</Link>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <div>
            <p className="mb-2">Before you go, check current hours, access and venue policies.</p>
            <p>{site.disclosure}</p>
          </div>
          <div className="footer-credit">
            <span>Mesa, Arizona</span>
            <p>Built and maintained by <ExternalLink compact href="https://oddlogicstudio.com">Odd Logic</ExternalLink></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
