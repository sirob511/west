import Image from "next/image";
const photos = {
  ballpark: {
    src: "/photos/sloan-park-2023.webp",
    alt: "The field, outfield lawn and grandstands at Sloan Park before a spring training game in March 2023.",
    caption: "Sloan Park, 2023",
    author: "Chew",
    source:
      "https://commons.wikimedia.org/wiki/File:Sloan_Park_during_Spring_Training_(2023).jpg",
    license: "https://creativecommons.org/licenses/by/4.0/",
    licenseName: "CC BY 4.0",
    width: 1400,
    height: 788,
  },
  park: {
    src: "/photos/riverview-lake-2024.webp",
    alt: "Palm trees and the paved walkway along Riverview Lake in Mesa on a sunny day.",
    caption: "Riverview Lake, 2024",
    author: "Max",
    source: "https://www.flickr.com/photos/13769222@N02/53489870776",
    license: "https://creativecommons.org/licenses/by/2.0/",
    licenseName: "CC BY 2.0",
    width: 1024,
    height: 768,
  },
};
export function PlacePhoto({
  className = "",
  place = "ballpark",
  eager = false,
}: {
  className?: string;
  eager?: boolean;
  place?: "ballpark" | "park";
}) {
  const p = photos[place];
  return (
    <figure className={`place-photo ${className}`}>
      <Image
        src={p.src}
        alt={p.alt}
        loading={eager ? "eager" : "lazy"}
        width={p.width}
        height={p.height}
        sizes="(max-width: 760px) 100vw, 650px"
      />
      <figcaption>
        {p.caption} · <a href={p.source}>{p.author}</a> ·{" "}
        <a href={p.license}>{p.licenseName}</a> · resized / cropped
      </figcaption>
    </figure>
  );
}
