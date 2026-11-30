import { notFound } from "next/navigation";
import { Wordmark } from "@/components/brand/Wordmark";
import { ExperienceArt } from "@/components/illustrations/ExperienceArt";
export const metadata = { robots: { index: false, follow: false } };
export default function OgCard() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div
      id="og"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        width: 1200,
        height: 630,
        background: "#faf8f0",
        overflow: "hidden",
        padding: "48px 58px",
      }}
    >
      <Wordmark size="lg" />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr",
          alignItems: "center",
          gap: 35,
          marginTop: 45,
        }}
      >
        <div>
          <p className="eyebrow">Your Wrigleyville West vacation</p>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 58,
              lineHeight: 1.05,
              letterSpacing: "-.04em",
              marginTop: 20,
            }}
          >
            Your Cubs spring.
            <br />
            <em style={{ color: "#95603e" }}>A vacation to remember.</em>
          </p>
          <p style={{ marginTop: 30, fontSize: 21 }}>
            Games. Backfields. A place to call home.
          </p>
        </div>
        <ExperienceArt object="practice" />
      </div>
      <p style={{ position: "absolute", bottom: 40, fontSize: 16 }}>
        wrigleyvillewest.org · An independent destination guide & trip planner
      </p>
    </div>
  );
}
