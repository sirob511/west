import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { SiteMenu } from "./SiteMenu";
import { HeaderLinks } from "./HeaderLinks";

export function SiteHeader() {
  return (
    <header role="banner" className="site-header">
      <div className="guide-wrap header-inner">
        <Link href="/">
          <Wordmark />
        </Link>
        <div className="header-navigation">
          <nav aria-label="Quick links" className="desktop-nav">
            <HeaderLinks />
          </nav>
          <SiteMenu
            summary={
              <summary className="menu-toggle">
                <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path className="menu-icon-lines" d="M3 5h14M3 10h14M3 15h14" />
                  <path className="menu-icon-close" d="m4 4 12 12M4 16 16 4" />
                </svg>
                Menu
              </summary>
            }
          >
            <nav aria-label="All pages" className="site-menu-panel">
              <HeaderLinks menu />
            </nav>
          </SiteMenu>
        </div>
      </div>
    </header>
  );
}
