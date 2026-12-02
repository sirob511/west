import type { Metadata, Viewport } from "next";
import { Fraunces } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./planner.css";
import "./guide.css";
import "./visitor-guide.css";
import "./external-links.css";
import "./map-guide.css";
import "./explore-guide.css";
import "./sloan-park.css";
import "./away-games.css";
import { SeasonNotice } from "@/components/layout/SeasonNotice";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { site } from "@/data/site";
import { OG_IMAGE, isProductionDeployment } from "@/lib/meta";
import { JsonLd } from "@/components/ui/JsonLd";
import { websiteStructuredData } from "@/lib/structured-data";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});
const sans = localFont({
  src: "../../public/fonts/dm-sans.woff2",
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Wrigleyville West – Cubs Spring Training & Sloan Park Visitor Guide",
    template: "%s · Wrigleyville West",
  },
  description: site.description,
  applicationName: site.name,
  robots: { index: isProductionDeployment, follow: isProductionDeployment },
  openGraph: {
    type: "website",
    siteName: "Wrigleyville West",
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
  formatDetection: { telephone: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#faf8f0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-US"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${sans.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={websiteStructuredData()} />
        <a href="#main" className="skip-link">Skip to content</a>
        <SeasonNotice />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        {/* Vercel Web Analytics: cookieless, aggregated page-view statistics. See /legal#privacy. */}
        <Analytics />
      </body>
    </html>
  );
}
