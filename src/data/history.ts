export type HistoryEvent = {
  year: string;
  date?: string;
  title: string;
  body: string;
  sources: string[];
  era: "early" | "mesa" | "hohokam" | "sloan";
};

// Ordered chronologically. Every entry is written from verified sources; see /sources.
export const history: HistoryEvent[] = [
  {
    year: "1922",
    title: "Island beginnings",
    body:
      "The Cubs hold spring training on Santa Catalina Island off the California coast. Apart from the war years, they keep going back until 1951.",
    sources: ["catalina-cubs"],
    era: "early",
  },
  {
    year: "1952",
    title: "First spring in Mesa",
    body:
      "The Cubs move their camp to Mesa and play at Rendezvous Park, a small ballpark near downtown. It is the start of a long relationship between the club and the city.",
    sources: ["mesa-hohokam-history"],
    era: "mesa",
  },
  {
    year: "1966",
    title: "A detour",
    body:
      "The Cubs leave Mesa and train in Long Beach, California, before settling in Scottsdale. For a few springs, Mesa has no Cubs at all.",
    sources: ["mesa-hohokam-history", "springtrainingonline-cubs"],
    era: "mesa",
  },
  {
    year: "1979",
    title: "Back to Mesa, for good",
    body:
      "The Cubs return to Mesa and play at HoHoKam Park, which opened in 1977 on the site of Rendezvous Park. They have trained in Mesa every spring since.",
    sources: ["mesa-hohokam-history"],
    era: "hohokam",
  },
  {
    year: "1997",
    title: "A new HoHoKam",
    body:
      "The old stadium is torn down and a new HoHoKam Stadium opens in February 1997 with about 12,500 seats. Crowds keep growing. In 2009 the Cubs set a Cactus League season attendance record there.",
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
