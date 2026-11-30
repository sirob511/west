import Image from "next/image";
type Scene = "ballpark" | "park" | "stay" | "food";
export function GuideArt({
  scene,
  className = "",
  eager = false,
}: {
  scene: Scene;
  className?: string;
  eager?: boolean;
}) {
  return (
    <div className={`guide-art art-${scene} ${className}`} aria-hidden="true">
      <Image
        src="/illustrations/mesa-scenes.webp"
        alt=""
        loading={eager ? "eager" : "lazy"}
        width={1536}
        height={1024}
        sizes="(max-width: 700px) 200vw, 100vw"
      />
    </div>
  );
}
