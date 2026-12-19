import { ExternalLink } from "@/components/ui/ExternalLink";
import Image from "next/image";
import { historyPhotos } from "@/data/history-photos";
const photos = {
  ...historyPhotos,
  grandstand: {
    src: "/photos/sloan-park-grandstand-2017.webp",
    alt: "Sloan Park grandstand in February 2017, with Cubs lettering on the scoreboard and team signs on the stadium fascia, photographed from the outfield side.",
    caption: "Sloan Park grandstand, February 2017",
    author: "redlegsfan21",
    source:
      "https://commons.wikimedia.org/wiki/File:Sloan_Park_(35676163164).jpg",
    license: "https://creativecommons.org/licenses/by-sa/2.0/",
    licenseName: "CC BY-SA 2.0",
    width: 1400,
    height: 1051,
  },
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
  "tempe-lake": {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/231021-1_Hayden_Flour_Mill_and_Tempe_Town_Lake.jpg/960px-231021-1_Hayden_Flour_Mill_and_Tempe_Town_Lake.jpg",
    alt: "Tempe Town Lake and the Hayden Flour Mill viewed from Tempe Butte.",
    caption: "Tempe Town Lake and Hayden Flour Mill, 2023",
    author: "Hunter Trick",
    source: "https://commons.wikimedia.org/wiki/File:231021-1_Hayden_Flour_Mill_and_Tempe_Town_Lake.jpg",
    license: "https://creativecommons.org/licenses/by-sa/4.0/",
    licenseName: "CC BY-SA 4.0",
    width: 960,
    height: 640,
    changes: "resized",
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
export type PlacePhotoId = keyof typeof photos;

export function PlacePhoto({
  className = "",
  place = "ballpark",
  eager = false,
}: {
  className?: string;
  eager?: boolean;
  place?: PlacePhotoId;
}) {
  const p = photos[place];
  return (
    <figure className={`place-photo ${className}`}>
      <Image
        src={p.src}
        unoptimized={p.src.startsWith("https://")}
        alt={p.alt}
        loading={eager ? "eager" : "lazy"}
        width={p.width}
        height={p.height}
        sizes="(max-width: 760px) 100vw, 650px"
      />
      <figcaption>
        {p.caption} ·{" "}
        <ExternalLink compact href={p.source}>
          {p.author}
        </ExternalLink>{" "}
        ·{" "}
        <ExternalLink compact href={p.license}>
          {p.licenseName}
        </ExternalLink>{" "}
        · {"changes" in p ? p.changes : "resized / cropped"}
      </figcaption>
    </figure>
  );
}
