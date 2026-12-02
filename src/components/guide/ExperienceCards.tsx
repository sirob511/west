import Link from "next/link";
import { experiences } from "@/data/experiences";
import { ExperienceArt } from "@/components/illustrations/ExperienceArt";
import { PlacePhoto } from "@/components/illustrations/PlacePhoto";

export function ExperienceCards({ all = false, headingLevel = 3, eager = false }: { all?: boolean; headingLevel?: 2 | 3; eager?: boolean }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="illustrated-cards">
      {(all ? experiences : experiences.slice(0, 6)).map((e, i) => (
        <article className="illustrated-card" key={e.id}>
          <div className="illustrated-card-art">
            {e.id === "game" ? <PlacePhoto eager={eager} /> : e.id === "family" ? <PlacePhoto place="park" /> : <ExperienceArt object={e.object} eager={eager && i < 3} />}
          </div>
          <div className="illustrated-card-copy">
            <Heading><Link href={e.href}>{e.title}</Link></Heading>
            <p>{e.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
