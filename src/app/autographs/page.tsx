import { AutographsGuide, autographFaq } from "@/components/guide/AutographsGuide";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata({ path: "/autographs" });

export default function AutographsPage() {
  return (
    <div className="guide-wrap field-guide autograph-guide">
      <header className="guide-opening"><h1>Cubs autographs</h1></header>
      <AutographsGuide />
      <JsonLd data={autographFaq} />
    </div>
  );
}
