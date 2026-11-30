import Image from "next/image";
import { notFound } from "next/navigation";
import { Wordmark } from "@/components/brand/Wordmark";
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
      }}
    >
      <div style={{ padding: "28px 42px" }}>
        <Wordmark size="lg" />
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 54,
            lineHeight: 1.05,
            letterSpacing: "-.04em",
            marginTop: 22,
            color: "#294b3e",
          }}
        >
          Baseball. Desert skies.
          <br />
          <em style={{ color: "#906347" }}>A very good getaway.</em>
        </p>
      </div>
      <Image
        src="/illustrations/mesa-field-guide.webp"
        alt=""
        width={1200}
        height={500}
        unoptimized
        style={{
          width: 1200,
          height: 350,
          objectFit: "cover",
          position: "absolute",
          bottom: 0,
        }}
      />
      <span
        style={{
          position: "absolute",
          bottom: 24,
          left: 42,
          background: "#faf8f0",
          padding: "10px 16px",
          fontSize: 18,
        }}
      >
        wrigleyvillewest.org · An independent destination guide
      </span>
    </div>
  );
}
