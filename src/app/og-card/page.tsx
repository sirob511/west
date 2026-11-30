import { notFound } from "next/navigation";
import { HeroPanorama } from "@/components/illustrations/HeroPanorama";
import { Wordmark } from "@/components/brand/Wordmark";

// Development-only canvas used by scripts/build-art.mjs to render the social sharing image.
// Production builds return 404 for this route.
export const metadata = { robots: { index: false, follow: false } };

export default function OgCard() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div id="og" className="fixed inset-0 z-[100] h-[630px] w-[1200px] overflow-hidden border-[10px] border-ink bg-[#f7ddb5]">
      <HeroPanorama className="absolute inset-x-0 bottom-0 h-[440px] w-full" />
      <div className="absolute left-12 top-9 flex items-center gap-8">
        <Wordmark size="lg" />
      </div>
      <p className="display absolute left-12 top-[7.6rem] text-[3.4rem] italic text-brick">Chicago baseball. Arizona sunshine.</p>
      <p className="label absolute right-10 top-12 rounded-full border-2 border-ink bg-paper px-4 py-1.5 text-base">Independent visitor guide</p>
    </div>
  );
}
