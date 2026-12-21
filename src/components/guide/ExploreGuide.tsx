"use client";

import { track } from "@vercel/analytics";
import { trackBestEffort } from "@/lib/analytics-safety";
import Image from "next/image";
import Link from "next/link";
import { useId, useState, useSyncExternalStore, type ReactNode } from "react";
import { experiences } from "@/data/experiences";
import type { GuideActivityId } from "@/data/guide-map";
import { ExperienceArt } from "@/components/illustrations/ExperienceArt";
import { SeasonNotice } from "@/components/layout/SeasonNotice";

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

/** Show one guide in place. Without JavaScript the choices link to their pages. */
export function ExploreGuide({ guides }: { guides: Record<GuideActivityId, ReactNode> }) {
  const activities = experiences.filter(({ id }) => id in guides);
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
                      trackBestEffort(() => track("guide_topic_select", { topic: id }));
                    }
                  }}>{content}</button>
                : <Link href={activity.href}>{content}</Link>}
            </div>
          );
        })}
      </div>
      <div key={selected} id={panelId} className="atlas-place" data-activity={selected}>
        <SeasonNotice atMap />
        {guides[selected]}
      </div>
    </section>
  );
}
