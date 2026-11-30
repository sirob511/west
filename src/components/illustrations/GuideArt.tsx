import { ExperienceArt, type ArtObject } from "./ExperienceArt";
// Editorial objects, never fabricated scenes of actual destinations.
const objects: Record<string, ArtObject> = {
  ballpark: "practice",
  park: "transport",
  stay: "stay",
  food: "food",
};
export function GuideArt({
  scene,
  className = "",
  eager = false,
}: {
  scene: "ballpark" | "park" | "stay" | "food";
  className?: string;
  eager?: boolean;
}) {
  return (
    <ExperienceArt
      object={objects[scene]}
      className={className}
      eager={eager}
    />
  );
}
