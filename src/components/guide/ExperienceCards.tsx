import Link from "next/link";
import Image from "next/image";
import { experiences, type ExperienceId } from "@/data/experiences";
import { ExperienceArt } from "@/components/illustrations/ExperienceArt";
import { PlacePhoto } from "@/components/illustrations/PlacePhoto";

export function ExperienceCards({ all = false, ids, headingLevel = 3, eager = false }: { all?: boolean; ids?: ExperienceId[]; headingLevel?: 2 | 3; eager?: boolean }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="illustrated-cards">
      {(ids ? experiences.filter((e) => ids.includes(e.id)) : all ? experiences : experiences.slice(0, 6)).map((e, i) => (
        <article className="illustrated-card" key={e.id}>
          <div className="illustrated-card-copy">
            <Heading><Link href={e.href}>{e.title}</Link></Heading>
          </div>
          <div className="illustrated-card-art">
            {e.id === "game" ? <figure><Image src="/illustrations/sloan-park-watercolor.webp" alt="" width={900} height={900} sizes="112px" loading={eager ? "eager" : "lazy"} className="game-card-art" /><figcaption className="art-credit"><Link href="/sources#sloan-park-watercolor">Art credit</Link></figcaption></figure> : e.id === "family" ? <PlacePhoto place="park" /> : <ExperienceArt object={e.object} eager={eager && i < 3} />}
          </div>
        </article>
      ))}
    </div>
  );
}
