"use client";

import { track } from "@vercel/analytics";
import Image from "next/image";
import Link from "next/link";
import { useId, useState, useSyncExternalStore, type ReactNode } from "react";
import { experiences } from "@/data/experiences";
import { activityLandmarks, activityMapNotes, type GuideActivityId } from "@/data/guide-map";
import { ExperienceArt } from "@/components/illustrations/ExperienceArt";
import { SeasonNotice } from "@/components/layout/SeasonNotice";
import { MapHotspots } from "./MapHotspots";

const activities = experiences.slice(0, 6);
const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

/** The same place, explored through six experiences. Ordinary guide links are
 * the server-rendered fallback; hydration adds only local map selection. */
export function ExploreGuide({ mapArtwork }: { mapArtwork: ReactNode }) {
  const [selected, setSelected] = useState<GuideActivityId>("game");
  const hydrated = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const panelId = useId();

  return (
    <section className="activity-atlas" aria-label="Explore Wrigleyville West">
      <div className="atlas-choices" role="group" aria-label="Choose an activity">
        {activities.map((activity) => {
          const id = activity.id as GuideActivityId;
          const content = <>
            <span className="atlas-choice-title">{activity.title}</span>
            <span className="atlas-choice-art" aria-hidden="true">
              {id === "game"
                ? <Image src="/illustrations/sloan-park-watercolor.webp" alt="" width={900} height={900} sizes="110px" loading="eager" />
                : <ExperienceArt object={activity.object} eager />}
            </span>
          </>;
          return (
            <div className="atlas-choice" key={id} data-active={selected === id}>
              {hydrated
                ? <button type="button" aria-pressed={selected === id} aria-controls={panelId} onClick={() => {
                    setSelected(id);
                    if (selected !== id) {
                      try {
                        track("guide_topic_select", { topic: id });
                      } catch {
                        // Analytics must not interrupt topic selection.
                      }
                    }
                  }}>{content}</button>
                : <Link href={activity.href}>{content}</Link>}
            </div>
          );
        })}
      </div>
      <div id={panelId} className="atlas-place" data-activity={selected}>
        <figure className="orientation-map">
          <SeasonNotice atMap />
          <MapHotspots key={selected} landmarks={activityLandmarks[selected]}>
            {mapArtwork}
          </MapHotspots>
          {activityMapNotes[selected] && <p className="atlas-map-note">{activityMapNotes[selected]}</p>}
        </figure>
      </div>
    </section>
  );
}
