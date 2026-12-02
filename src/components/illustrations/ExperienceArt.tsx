import Image from "next/image";
export type ArtObject =
  "practice" | "autographs" | "gear" | "stay" | "food" | "transport" | "dog";
const positions: Record<Exclude<ArtObject, "dog">, [number, number]> = {
  practice: [0, 0],
  autographs: [1, 0],
  gear: [2, 0],
  stay: [0, 1],
  food: [1, 1],
  transport: [2, 1],
};
export function ExperienceArt({
  object,
  className = "",
  eager = false,
}: {
  object: ArtObject;
  className?: string;
  eager?: boolean;
}) {
  if (object === "dog")
    return (
      <div
        className={`experience-art single-art ${className}`}
        aria-hidden="true"
      >
        <Image
          src="/illustrations/dog-travel-baseball.webp"
          alt=""
          width={1024}
          height={1024}
          loading={eager ? "eager" : "lazy"}
          sizes="(max-width: 700px) 300px, 500px"
        />
      </div>
    );
  const [x, y] = positions[object];
  return (
    <div className={`experience-art ${className}`} aria-hidden="true">
      <Image
        src="/illustrations/experience-objects-transparent.webp"
        alt=""
        width={1536}
        height={1024}
        loading={eager ? "eager" : "lazy"}
        sizes="(max-width: 700px) 1100px, 1200px"
        style={{ left: `${x * -100}%`, top: `${y * -100}%` }}
      />
    </div>
  );
}
