import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { MobileMenu } from "./MobileMenu";
import { HeaderLinks } from "./HeaderLinks";

export function SiteHeader() {
  return (
    <header role="banner" className="site-header">
      <div className="guide-wrap header-inner">
        <Link href="/">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="desktop-nav">
          <HeaderLinks />
        </nav>
        <MobileMenu
          summary={
            <summary className="menu-toggle">
              <span aria-hidden="true">☰</span> Menu
            </summary>
          }
        >
          <nav aria-label="Main" className="mobile-menu">
            <HeaderLinks mobile />
          </nav>
        </MobileMenu>
      </div>
    </header>
  );
}
