import { HotelGuide, hotelSummary } from "@/components/guide/HotelGuide";
import { JsonLd } from "@/components/ui/JsonLd";
import { hotelsStructuredData } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata({ path: "/where-to-stay" });

export default function StayPage() {
  return (
    <div className="guide-wrap hotel-stay-guide">
      <JsonLd data={hotelsStructuredData()} />
      <header className="guide-opening">
        <h1>Hotels near Sloan Park</h1>
        <p>{hotelSummary}</p>
      </header>
      <HotelGuide />
    </div>
  );
}
