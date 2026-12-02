import type { historyPhotos } from "./history-photos";

export type HistoryEvent = {
  year: string;
  date?: string;
  photo?: keyof typeof historyPhotos | "grandstand";
  archivePhoto?: { label: string; url: string };
  title: string;
  body: string;
  sources: string[];
  era: "early" | "mesa" | "hohokam" | "sloan";
};

// Ordered chronologically. Every entry is written from verified sources; see /sources.
export const history: HistoryEvent[] = [
  {
    year: "1921",
    title: "Spring training on Catalina Island",
    body:
      "Cubs owner William Wrigley Jr. brings the club to Avalon, on Santa Catalina Island off Southern California. Except for three wartime springs, it remains their camp through 1951.",
    photo: "wrigley",
    archivePhoto: {
      label: "See the Cubs on Catalina in the late 1920s",
      url: "https://lacountylibrary.contentdm.oclc.org/digital/collection/p15952coll10/id/30/",
    },
    sources: ["cubs-media-guide-spring", "lacounty-catalina-history"],
    era: "early",
  },
  {
    year: "1943–45",
    title: "A wartime camp in Indiana",
    body:
      "For three springs during World War II, the Cubs train in French Lick, Indiana. They return to Catalina in 1946.",
    sources: ["cubs-media-guide-spring"],
    era: "early",
  },
  {
    year: "1952",
    title: "First spring in Mesa",
    body:
      "The Cubs move their camp to Mesa and play at Rendezvous Park, a small ballpark near downtown. It is the start of a long relationship between the club and the city.",
    archivePhoto: {
      label: "See a 1950s Rendezvous Park photo from the Mesa Historical Museum",
      url: "https://www.phoenixnewtimes.com/arts-culture/cactus-league-spring-training-in-phoenix-photos-through-the-decades-40646477/#:~:text=Members%20of%20the%20Chicago%20Cubs%20at%20Mesa",
    },
    sources: ["mesa-hohokam-history"],
    era: "mesa",
  },
  {
    year: "1966",
    title: "From Mesa to Long Beach and Scottsdale",
    body:
      "After 14 springs in Mesa, the Cubs train in Long Beach, California, in 1966. Scottsdale becomes their spring home from 1967 through 1978.",
    sources: ["cubs-media-guide-spring"],
    era: "mesa",
  },
  {
    year: "1977",
    title: "The first Hohokam ballpark opens",
    body:
      "The Oakland Athletics move from downtown’s Rendezvous Park to Mesa’s new Hohokam ballpark north of downtown.",
    sources: ["mesa-hohokam-history", "mesa-city-history"],
    era: "hohokam",
  },
  {
    year: "1979",
    title: "The Cubs return to Mesa",
    body:
      "The Cubs move back from Scottsdale and take over the first Hohokam ballpark as the Athletics leave for Scottsdale. Mesa has been the Cubs’ spring training home ever since.",
    sources: ["mesa-hohokam-history"],
    era: "hohokam",
  },
  {
    year: "1997",
    title: "A bigger Hohokam Stadium",
    body:
      "A larger stadium replaces the original at Hohokam Park in February. In 2009, the Cubs set a Cactus League season attendance record there.",
    photo: "hohokam",
    sources: ["mesa-hohokam-history", "mlb-attendance-2014"],
    era: "hohokam",
  },
  {
    year: "2010",
    date: "Nov. 2, 2010",
    title: "Mesa votes yes",
    body:
      "Mesa voters approve Proposition 420, with about 63% in favor, to pay for a new Cubs spring training complex. Before the vote, the club pitches a Chicago-themed district of shops, restaurants and a hotel around the ballpark. It calls the idea Wrigleyville West.",
    sources: ["ballotpedia-prop420", "boysofspring-wwest"],
    era: "sloan",
  },
  {
    year: "2011",
    title: "The district waits",
    body:
      "In February 2011 the Cubs say the retail district will have to wait until the ballpark is finished, \"if it happens at all,\" because interest from businesses is thin. The ballpark goes ahead without it.",
    sources: ["ballparkdigest-wwest"],
    era: "sloan",
  },
  {
    year: "2012",
    date: "July 11, 2012",
    title: "Ground is broken",
    body:
      "Construction starts on the former Riverview Golf Course next to Riverview Park. Populous designs the ballpark and complex.",
    sources: ["wikipedia-sloan", "populous-sloan"],
    era: "sloan",
  },
  {
    year: "2013",
    date: "Mar. 28, 2013",
    title: "Farewell to Hohokam",
    body:
      "Chicago plays its final spring home game at Hohokam Stadium. Alfonso Soriano homers, but Seattle wins 6–4. The Cubs move to their new Mesa ballpark the following spring.",
    photo: "watkins",
    sources: ["mlb-hohokam-finale", "mesa-hohokam-history"],
    era: "hohokam",
  },
  {
    year: "2014",
    date: "Feb. 27, 2014",
    title: "Cubs Park opens",
    body:
      "The new ballpark, then called Cubs Park, hosts its first game: a 5–2 loss to Arizona in front of 14,486 fans, a Cactus League record at the time. The first season draws 213,815, another record.",
    sources: ["mlb-debut-2014", "mlb-attendance-2014"],
    era: "sloan",
  },
  {
    year: "2015",
    date: "Jan. 8, 2015",
    title: "Sloan Park, and a first hotel",
    body:
      "The ballpark is renamed Sloan Park under a naming-rights deal with Sloan Valve Co., a Chicago-area manufacturer. That April, the Sheraton Mesa Hotel at Wrigleyville West opens across the street. It is the first building to carry the name.",
    sources: ["mlb-sloan-naming-2015", "hospitality-design-sheraton"],
    era: "sloan",
  },
  {
    year: "2017",
    date: "Feb. 24, 2017",
    title: "Back in Mesa as World Series champions",
    body:
      "After winning the 2016 World Series, the Cubs return to Sloan Park as defending champions. Fans line up outside the ballpark for a photo with the trophy the day before the home opener.",
    photo: "grandstand",
    sources: ["mlb-cubs-trophy-mesa"],
    era: "sloan",
  },
  {
    year: "2020",
    title: "A second Wrigleyville West hotel",
    body:
      "The Courtyard Mesa at Wrigleyville West opens directly across Rio Salado Parkway from the ballpark. Next door, the first UNION office building goes up on city land in the wider Riverview District.",
    sources: ["travelweekly-courtyard", "harvard-union", "azbigmedia-union"],
    era: "sloan",
  },
  {
    year: "2025",
    date: "Mar. 8, 2025",
    title: "The biggest spring crowd",
    body:
      "Sloan Park announces 16,161 fans for a game against Seattle, a single-game spring training attendance record.",
    sources: ["mlb-record-2025"],
    era: "sloan",
  },
  {
    year: "2026",
    title: "Thirteen straight",
    body:
      "The Cubs lead the Cactus League in attendance for the 13th straight spring.",
    sources: ["cactus-attendance-2026"],
    era: "sloan",
  },
];
