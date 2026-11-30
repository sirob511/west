import Link from "next/link";
import { experiences } from "@/data/experiences";
import { ExperienceArt } from "@/components/illustrations/ExperienceArt";
import { PlacePhoto } from "@/components/illustrations/PlacePhoto";
import { SaveExperience } from "@/components/planner/SaveExperience";
export function ExperienceCards({ all = false }: { all?: boolean }) {
  return (
    <div className="experience-cards">
      {(all ? experiences : experiences.slice(0, 6)).map((e, i) => (
        <article className="experience-card" key={e.id}>
          <div className="experience-card-visual">
            {e.id === "game" ? (
              <PlacePhoto eager={all} />
            ) : e.id === "family" ? (
              <PlacePhoto place="park" />
            ) : (
              <ExperienceArt object={e.object} />
            )}
          </div>
          <div className="experience-card-copy">
            <span className="eyebrow">
              0{i + 1} / {e.short}
            </span>
            <h3>
              <Link href={e.href}>
                {e.title} <span aria-hidden="true">→</span>
              </Link>
            </h3>
            <p>{e.description}</p>
            <SaveExperience id={e.id} />
          </div>
        </article>
      ))}
    </div>
  );
}
