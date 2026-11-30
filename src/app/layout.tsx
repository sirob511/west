import type { Metadata, Viewport } from "next";
import { Fraunces, Barlow, Barlow_Condensed } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { site } from "@/data/site";
import { OG_IMAGE } from "@/lib/meta";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});
const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});
const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Wrigleyville West – Cubs Spring Training & Sloan Park Visitor Guide",
    template: "%s · Wrigleyville West",
  },
  description: site.description,
  applicationName: site.name,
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
  themeColor: "#fbf4e4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className={`${fraunces.variable} ${barlow.variable} ${barlowCondensed.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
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
