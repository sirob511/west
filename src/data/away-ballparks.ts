export type AwayBallparkDetails = {
  name: string;
  address: string;
  officialUrl: string;
  quickFact: string;
  checked: string;
  sources: { title: string; url: string; supports: string }[];
};

// Supplemental visitor details keyed to the venue IDs in routes.json.
// Team assignments were confirmed against the Cactus League venue pages below.
// Driving estimates remain in routes.json, with their separate routing provenance.
export const awayBallparkDetails: Record<string, AwayBallparkDetails> = {
  "venue-2507": {
    name: "Hohokam Stadium",
    address: "1235 N. Center St., Mesa, AZ 85201",
    officialUrl: "https://www.mlb.com/athletics/spring-training/ballpark",
    quickFact: "The Cubs played here through 2013, before moving to Sloan Park.",
    checked: "2026-12-02",
    sources: [
      {
        title: "City of Mesa: Hohokam Stadium",
        url: "https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Parks-Facilities/Hohokam-Stadium",
        supports: "Street address and the Cubs’ final spring season here in 2013.",
      },
      {
        title: "Cactus League: Hohokam Stadium",
        url: "https://cactusleague.com/stadium.php?cID=33",
        supports: "Current stadium name and Athletics tenancy.",
      },
    ],
  },
  "venue-2532": {
    name: "Scottsdale Stadium",
    address: "7408 E. Osborn Rd., Scottsdale, AZ 85251",
    officialUrl: "https://scottsdalestadium.com/",
    quickFact: "Old Town’s restaurants, bars and galleries are a short walk from the ballpark.",
    checked: "2026-12-02",
    sources: [
      {
        title: "City of Scottsdale: Scottsdale Stadium",
        url: "https://www.scottsdaleaz.gov/scottsdale-stadium",
        supports: "Street address and official stadium website.",
      },
      {
        title: "Cactus League: Scottsdale Stadium",
        url: "https://cactusleague.com/stadium.php?cID=35",
        supports: "Giants tenancy and walkable Old Town restaurants, bars and galleries.",
      },
    ],
  },
  "venue-2500": {
    name: "Tempe Diablo Stadium",
    address: "2200 W. Alameda Dr., Tempe, AZ 85282",
    officialUrl: "https://www.mlb.com/angels/spring-training/ballpark",
    quickFact: "The rocky Buttes provide a distinctive backdrop to the Angels’ spring home.",
    checked: "2026-12-02",
    sources: [
      {
        title: "City of Tempe: Diablo Stadium",
        url: "https://www.tempe.gov/government/community-services/community-recreation-centers/diablo-stadium",
        supports: "Street address and Angels tenancy.",
      },
      {
        title: "Arizona Office of Tourism: Tempe Diablo Stadium",
        url: "https://www.visitarizona.com/directory/tempe-diablo-stadium",
        supports: "Views of the Buttes and postal address.",
      },
      {
        title: "Cactus League: Tempe Diablo Stadium",
        url: "https://cactusleague.com/stadium.php?cID=37",
        supports: "Current stadium name and Angels tenancy.",
      },
    ],
  },
  "venue-4249": {
    name: "Salt River Fields at Talking Stick",
    address: "7555 N. Pima Rd., Scottsdale, AZ 85258",
    officialUrl: "https://saltriverfields.com/",
    quickFact: "The seating bowl was designed to reduce direct sun, with many seats shaded for much of the game.",
    checked: "2026-12-02",
    sources: [
      {
        title: "Salt River Fields",
        url: "https://saltriverfields.com/",
        supports: "Official venue website and postal address.",
      },
      {
        title: "Cactus League: Salt River Fields at Talking Stick",
        url: "https://cactusleague.com/stadium.php?cID=42",
        supports: "Diamondbacks and Rockies tenancy; seating designed to reduce sun exposure.",
      },
    ],
  },
  "venue-2518": {
    name: "American Family Fields of Phoenix",
    address: "3805 N. 53rd Ave., Phoenix, AZ 85031",
    officialUrl: "https://www.mlb.com/brewers/spring-training/ballpark",
    quickFact: "A shaded concourse overlooks the recessed field, with a grassy berm beyond the outfield.",
    checked: "2026-12-02",
    sources: [
      {
        title: "Milwaukee Brewers: American Family Fields of Phoenix",
        url: "https://www.mlb.com/brewers/spring-training/ballpark",
        supports: "Street address and official venue website.",
      },
      {
        title: "Cactus League: American Family Fields of Phoenix",
        url: "https://cactusleague.com/stadium.php?cID=39",
        supports: "Brewers tenancy, shaded concourse, recessed field and berm seating.",
      },
    ],
  },
  "venue-3809": {
    name: "Camelback Ranch–Glendale",
    // The venue uses Glendale branding but has a Phoenix postal address.
    address: "10710 W. Camelback Rd., Phoenix, AZ 85037",
    officialUrl: "https://www.mlb.com/camelback-ranch",
    quickFact: "A lake separates the White Sox practice area to the west from the Dodgers’ side to the east.",
    checked: "2026-12-02",
    sources: [
      {
        title: "Camelback Ranch–Glendale",
        url: "https://www.mlb.com/camelback-ranch",
        supports: "Official venue website and Phoenix postal address.",
      },
      {
        title: "Cactus League: Camelback Ranch–Glendale",
        url: "https://cactusleague.com/stadium.php?cID=41",
        supports: "White Sox and Dodgers tenancy; water feature separating the two practice areas.",
      },
    ],
  },
  "venue-2530": {
    name: "Peoria Sports Complex",
    address: "16101 N. 83rd Ave., Peoria, AZ 85382",
    officialUrl: "https://www.peoriasportscomplex.com/",
    quickFact: "The ballpark sits in Peoria’s P83 district, with a large outfield lawn.",
    checked: "2026-12-02",
    sources: [
      {
        title: "Peoria Sports Complex: Contact Us",
        url: "https://www.peoriasportscomplex.com/minor-leagues/contact-us",
        supports: "Street address and official venue website.",
      },
      {
        title: "Cactus League: Peoria Sports Complex",
        url: "https://cactusleague.com/stadium.php?cID=34",
        supports: "Mariners and Padres tenancy, P83 district location and lawn seating.",
      },
    ],
  },
  "venue-3834": {
    name: "Goodyear Ballpark",
    address: "1933 S. Ballpark Way, Goodyear, AZ 85338",
    officialUrl: "https://www.goodyearbp.com/",
    quickFact: "The concourse circles the entire field, so you can walk a lap without losing sight of the game.",
    checked: "2026-12-02",
    sources: [
      {
        title: "Goodyear Ballpark: Directions and Parking",
        url: "https://www.goodyearbp.com/Ballpark/Directions-and-Parking",
        supports: "Street address and official venue website.",
      },
      {
        title: "Cactus League: Goodyear Ballpark",
        url: "https://cactusleague.com/stadium.php?cID=40",
        supports: "Guardians and Reds tenancy; 360-degree concourse with field views.",
      },
    ],
  },
  "venue-2603": {
    name: "Surprise Stadium",
    // The current stadium A–Z guide supersedes older listings of 15930 N. Bullard.
    address: "15850 N. Bullard Ave., Surprise, AZ 85374",
    officialUrl: "https://www.surprisestadium.com/",
    quickFact: "The stadium shares a recreation campus with a community park and fishing lake.",
    checked: "2026-12-02",
    sources: [
      {
        title: "Surprise Stadium: A–Z Guide",
        url: "https://www.surprisestadium.com/stadium-info/stadium-a-z",
        supports: "Current stadium street address.",
      },
      {
        title: "Cactus League: Surprise Stadium",
        url: "https://cactusleague.com/stadium.php?cID=36",
        supports: "Royals and Rangers tenancy; recreation campus, community park and fishing lake.",
      },
    ],
  },
};
