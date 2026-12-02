import { springStatus } from "./spring-status";

// Source registry. Every factual claim on the site should trace to one or more of these.
// `checked` is the date we last confirmed the source supports the claim.
export type Source = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  checked: string; // YYYY-MM-DD
  supports: string;
  kind: "official" | "government" | "news" | "reference" | "data" | "industry";
  note?: string;
};

export const sources: Source[] = [
  {
    id: "courtyard-pet-policy",
    title: "Courtyard Mesa at Wrigleyville West: hotel information",
    publisher: "Marriott",
    url: "https://www.marriott.com/en-us/hotels/phxce-courtyard-mesa-at-wrigleyville-west/overview/",
    checked: "2026-12-02",
    kind: "official",
    supports:
      "Pets welcome; $50 nonrefundable fee per stay and maximum two pets. Complimentary on-site guest parking. No airport shuttle listed.",
    note: "Confirm room eligibility, current fees, weight restrictions and unattended-pet rules directly before booking.",
  },
  {
    id: "sheraton-pet-policy",
    title: "Sheraton Mesa Hotel at Wrigleyville West: hotel information",
    publisher: "Marriott",
    url: "https://www.marriott.com/en-us/hotels/phxww-sheraton-mesa-hotel-at-wrigleyville-west/overview/",
    checked: "2026-12-02",
    kind: "official",
    supports:
      "Dog-friendly rooms; $50 nonrefundable fee per stay, maximum two pets and listed 60 lb limit. Complimentary on-site guest parking. No airport shuttle listed.",
    note: "Confirm room eligibility, current fees and unattended-pet rules directly before booking.",
  },
  {
    id: "mesa-park-rules",
    title: "Mesa park rules",
    publisher: "City of Mesa",
    url: "https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Park-Rules",
    checked: "2026-11-30",
    kind: "government",
    supports:
      "Dogs must be controlled on a physical leash no longer than six feet; animals are excluded from playgrounds, including sand and woodchip areas; owners must clean up after pets.",
  },
  {
    id: "phx-rideshare",
    title: "Ride share at Phoenix Sky Harbor",
    publisher: "Phoenix Sky Harbor International Airport",
    url: "https://www.skyharbor.com/ground-transportation/ride-share/",
    checked: "2026-11-30",
    kind: "government",
    supports:
      "Rideshare services and designated terminal pickup locations; request a ride after collecting baggage.",
  },
  {
    id: "marriott-courtyard-dining",
    title: "Courtyard Mesa at Wrigleyville West: dining",
    publisher: "Marriott",
    url: "https://www.marriott.com/en-us/hotels/phxce-courtyard-mesa-at-wrigleyville-west/dining/",
    checked: "2026-11-30",
    kind: "official",
    supports:
      "The Bistro offers breakfast and coffee at the Courtyard. Check current hours and menus before visiting.",
  },
  {
    id: "abc15-sloan-tour",
    title:
      "Take a tour of Sloan Park, the spring training home of the Chicago Cubs",
    publisher: "ABC15 Arizona",
    url: "https://www.abc15.com/news/news-photo-gallery/take-a-tour-of-sloan-park-the-spring-training-home-of-the-chicago-cubs",
    checked: "2026-11-30",
    kind: "news",
    supports:
      "Documentary views of Sloan Park, including the replica marquee inside the First Base Gate.",
    note: "Linked for context; no ABC15 photographs are copied or reused by this site.",
  },
  {
    id: "bcb-2026-visitor",
    title: "A visitor’s guide to 2026 Arizona spring training",
    publisher: "Al Yellon, Bleed Cubbie Blue",
    url: "https://www.bleedcubbieblue.com/chicago-cubs-spring-training/201926/2026-arizona-spring-training-visitors-guide",
    checked: "2026-12-02",
    kind: "news",
    supports:
      "First-hand 2026 account of a kids-only autograph area near Field 1 and occasional player stops near the Home Plate Gate. 2026 game-day parking reported at $12–$20 per car, depending on lot.",
    note: "Visitor report, not official access policy. Locations and age rules must be reconfirmed on the day.",
  },
  {
    id: "spring-connection-autographs",
    title: "Cubs Spring Training Autographs",
    publisher: "Spring Training Connection",
    url: "https://www.springtrainingconnection.com/autographs/cubs.html",
    checked: "2026-11-30",
    kind: "reference",
    supports:
      "Photographic visitor guide to the player walkway near the Home Plate Gate.",
    note: "Undated location reference only. Its older re-entry advice is not used; the 2026 official guide does not permit re-entry.",
  },
  {
    id: "cubs-workouts",
    title: "Spring Training Workout Schedule",
    publisher: "Chicago Cubs (MLB.com)",
    url: "https://www.mlb.com/cubs/sloan-park/schedule/practice",
    checked: "2026-11-30",
    kind: "official",
    supports:
      "Official daily practice schedule destination. No 2027 workout times were published at review.",
  },
  // Official club / league
  {
    id: "cubs-guide-2026",
    title: "Sloan Park A-to-Z Guide",
    publisher: "Chicago Cubs (MLB.com)",
    url: "https://www.mlb.com/cubs/sloan-park/guide",
    checked: "2026-11-30",
    kind: "official",
    supports:
      "2026 policies: gate times, four gates, bag size limits, prohibited items, cashless payment, no re-entry, practice-field access (Fields 3–6), general shade guidance by seating area, Kids Run the Bases, seating area names.",
  },
  {
    id: "cubs-transportation-2026",
    title: "Sloan Park Transportation",
    publisher: "Chicago Cubs (MLB.com)",
    url: "https://www.mlb.com/cubs/sloan-park/transportation",
    checked: "2026-11-30",
    kind: "official",
    supports:
      "2026 rideshare zone, free Mesa Riverview and Tempe Marketplace shuttles, light rail plus Route 96 guidance, freeway exits, lot opening times, accessible parking and cart shuttle.",
  },
  {
    id: "mlb-faq-2026",
    title: "Cubs 2026 Spring Training information FAQ",
    publisher: "MLB.com",
    url: "https://www.mlb.com/news/cubs-2026-spring-training-information-faq",
    checked: "2026-11-30",
    kind: "official",
    supports:
      "2026 report dates, practice-field viewing across Clark Street, walking path between fields and stadium.",
  },
  {
    id: "cubs-rooftop",
    title: "Budweiser Rooftop at Sloan Park",
    publisher: "Chicago Cubs (MLB.com)",
    url: "https://www.mlb.com/cubs/sloan-park/budweiser-rooftop",
    checked: "2026-11-30",
    kind: "official",
    supports: "Rooftop deck description: unassigned seating, mostly sunny.",
  },
  {
    id: "cubs-tickets",
    title: "Sloan Park single-game tickets",
    publisher: "Chicago Cubs (MLB.com)",
    url: "https://www.mlb.com/cubs/sloan-park/tickets/single-game",
    checked: "2026-11-30",
    kind: "official",
    supports: "Official ticket channel for Sloan Park games.",
  },
  {
    id: "cubs-spring-schedule",
    title: "Cubs Spring Training schedule",
    publisher: "Chicago Cubs (MLB.com)",
    url: "https://www.mlb.com/cubs/schedule/spring-training",
    checked: "2026-11-30",
    kind: "official",
    supports: "Official schedule page, including any changes to start times.",
  },
  {
    id: "mlb-2027-spring-release",
    title: "MLB announces 2027 Spring Training schedule",
    publisher: "Major League Baseball",
    url: "https://www.mlb.com/press-release/press-release-mlb-announces-2027-spring-training-schedule",
    checked: "2026-11-30",
    kind: "official",
    supports:
      "All clubs open Cactus and Grapefruit League play on Feb. 19, 2027.",
  },
  {
    id: "statsapi-2027",
    title: "MLB schedule data: Cubs 2027 spring games",
    publisher: "MLB Stats API",
    url: "https://statsapi.mlb.com/api/v1/schedule?sportId=1&teamId=112&gameType=S,E&season=2027&hydrate=venue(location)",
    checked: "2026-11-30",
    kind: "data",
    supports:
      "Game-by-game dates, opponents, home/away and venues for 2027. Start times are listed but not yet confirmed by the club.",
  },
  {
    id: "statsapi-venues-2027",
    title: "MLB team data: 2027 spring venues",
    publisher: "MLB Stats API",
    url: "https://statsapi.mlb.com/api/v1/teams?sportId=1&season=2027&hydrate=springVenue(location),springLeague",
    checked: "2026-11-30",
    kind: "data",
    supports:
      "Which Cactus League clubs train at which ballpark in 2027, and ballpark coordinates.",
  },
  {
    id: "brewers-2027-release",
    title: "Brewers announce 2027 Spring Training schedule",
    publisher: "Milwaukee Brewers (MLB.com)",
    url: "https://www.mlb.com/press-release/press-release-brewers-announce-2027-spring-training-schedule",
    checked: "2026-11-30",
    kind: "official",
    supports: "Cross-check of the March 22–23, 2027 games at Sloan Park.",
  },
  {
    id: "suntimes-2027-regular",
    title: "Cubs 2027 schedule: Opening Day at Wrigley Field",
    publisher: "Chicago Sun-Times",
    url: "https://chicago.suntimes.com/cubs/2026/07/16/cubs-2027-schedule-opening-day-wrigley-field-all-star-game-crosstown-games-white-sox",
    checked: "2026-11-30",
    kind: "news",
    supports:
      "Cubs open the 2027 regular season March 25 vs. Cleveland at Wrigley Field.",
  },
  {
    id: "ap-labor-2026",
    title:
      "MLB's 2027 season threatened with lockout looming when labor deal expires Dec. 1",
    publisher: "Associated Press (via KSL)",
    url: "https://www.ksl.com/article/51642422/mlbs-2027-season-threatened-with-lockout-looming-when-labor-deal-expires-dec-1",
    checked: "2026-11-30",
    kind: "news",
    supports:
      "The collective bargaining agreement expires Dec. 1, 2026; a work stoppage could affect spring training.",
  },
  {
    id: "mlb-lockout-2026",
    title: "Without agreement on new CBA, MLB commences lockout",
    publisher: "MLB.com",
    url: springStatus.sources.announcement,
    checked: springStatus.checked,
    kind: "official",
    supports: "Owners initiated a lockout on December 2, 2026.",
  },
  {
    id: "mlb-lockout-outlook-2026",
    title: "MLB lockout questions and answers, 2026–27",
    publisher: "MLB.com",
    url: springStatus.sources.outlook,
    checked: springStatus.checked,
    kind: "official",
    supports: "MLB's stated intention to start spring training on time; this is not a guaranteed start date.",
  },
  {
    id: "ap-lockout-2026",
    title: "MLB locks out its players in salary cap fight that risks 2027 season",
    publisher: "Associated Press",
    url: springStatus.sources.reporting,
    checked: springStatus.checked,
    kind: "news",
    supports: "December 2 lockout, expired labor agreement and salary-cap disagreement.",
  },
  // History
  {
    id: "cubs-dedication-2014",
    title:
      "Cubs Park dedicated in Mesa, ready for Spring Training's first pitch",
    publisher: "Chicago Cubs (MLB.com), 2014",
    url: "https://www.mlb.com/cubs/news/cubs-park-dedicated-in-mesa-ready-for-spring-trainings-first-pitch/c-67691956",
    checked: "2026-11-30",
    kind: "official",
    supports:
      "Wrigley-inspired design elements (brick backstop wall, green scoreboard and clock, arched light towers, marquee replica, left-field bleachers), practice-field and clubhouse facilities at opening, 30-year agreement.",
  },
  {
    id: "mlb-unveiled-2014",
    title: "New Spring Training ballpark, complex unveiled in Mesa",
    publisher: "MLB.com, 2014",
    url: "https://www.mlb.com/cubs/news/cubs-spring-training-ballpark-complex-unveiled-in-mesa/c-67698502",
    checked: "2026-11-30",
    kind: "official",
    supports:
      "Ballpark and complex description at opening, including the attempt to grow ivy.",
  },
  {
    id: "mlb-debut-2014",
    title: "Cubs Park debuts to record crowd",
    publisher: "MLB.com, 2014",
    url: "https://www.mlb.com/news/cubs-park-debuts-to-record-crowd/c-68421906",
    checked: "2026-11-30",
    kind: "official",
    supports:
      "First game Feb. 27, 2014 vs. Arizona; 14,486 fans, a Cactus League single-game record at the time.",
  },
  {
    id: "mlb-attendance-2014",
    title: "Cubs set new Cactus League attendance mark",
    publisher: "MLB.com, 2014",
    url: "https://www.mlb.com/cubs/news/cubs-set-new-cactus-league-attendance-mark/c-70604358",
    checked: "2026-11-30",
    kind: "official",
    supports:
      "213,815 fans in the first season, a Cactus League record at the time.",
  },
  {
    id: "mlb-sloan-naming-2015",
    title: "Cubs rename spring home Sloan Park",
    publisher: "MLB.com, 2015",
    url: "https://www.mlb.com/news/cubs-rename-spring-home-sloan-park/c-105915764",
    checked: "2026-11-30",
    kind: "official",
    supports:
      "Naming-rights agreement with Sloan Valve Co., announced Jan. 8, 2015.",
  },
  {
    id: "mlb-record-2025",
    title: "Cubs, Mariners set single-game Spring Training attendance record",
    publisher: "MLB.com, 2025",
    url: "https://www.mlb.com/news/cubs-mariners-set-spring-training-attendance-record-at-sloan-park",
    checked: "2026-11-30",
    kind: "official",
    supports:
      "16,161 fans on March 8, 2025, a spring training single-game record.",
  },
  {
    id: "cactus-attendance-2026",
    title: "2026 Cactus League attendance release",
    publisher: "Cactus League",
    url: "https://cactusleague.com/dugout-post.php?cID=825",
    checked: "2026-11-30",
    kind: "industry",
    supports:
      "Cubs led the Cactus League in attendance for a 13th straight year in 2026.",
  },
  {
    id: "cubs-media-guide-spring",
    title: "Spring training sites since 1900",
    publisher: "Chicago Cubs",
    url: "https://pressbox.athletics.com/Publications/MLB%20Media%20Guides/Archives/2019%20Media%20Guides/2019%20Chicago%20Cubs%20Media%20Guide.pdf#page=407",
    checked: "2026-12-02",
    kind: "official",
    supports: "The club lists Catalina from 1921, French Lick from 1943 through 1945, and the exact years of the first Mesa camp, Long Beach and Scottsdale.",
  },
  {
    id: "lacounty-catalina-history",
    title: "Catalina Island local history",
    publisher: "Los Angeles County Library",
    url: "https://library.lacounty.gov/catalina-island-local-history/",
    checked: "2026-12-02",
    kind: "government",
    supports: "The Cubs trained at the Las Casitas ball field in Avalon and began in 1921.",
  },
  {
    id: "mesa-city-history",
    title: "A brief history of Mesa",
    publisher: "City of Mesa",
    url: "https://www.mesaaz.gov/Government/About-Mesa/Mesa-History",
    checked: "2026-12-02",
    kind: "government",
    supports: "Rendezvous Park stood at Second and Center streets. The Oakland Athletics moved from there to the first Hohokam Stadium in 1977.",
  },
  {
    id: "mlb-hohokam-finale",
    title: "Soriano homers in Cubs’ finale at Hohokam Park",
    publisher: "MLB",
    url: "https://www.mlb.com/news/alfonso-soriano-hit-his-fifth-spring-homer-in-the-cubs-finale-at-hohokam-park/c-43440854",
    checked: "2026-12-02",
    kind: "official",
    supports: "On March 28, 2013, Seattle beat the Cubs 6–4 in Chicago’s final home game at Hohokam Park.",
  },
  {
    id: "mlb-cubs-trophy-mesa",
    title: "Cubs fans come to Spring Training for trophy",
    publisher: "MLB",
    url: "https://www.mlb.com/news/cubs-fans-come-to-spring-training-for-trophy-c216924110",
    checked: "2026-12-02",
    kind: "official",
    supports: "The defending champions brought the World Series trophy to Mesa for a February 24, 2017 fan rally outside Sloan Park.",
  },
  {
    id: "mesa-hohokam-history",
    title: "Hohokam Stadium history",
    publisher: "City of Mesa",
    url: "https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Parks-Facilities/Hohokam-Stadium",
    checked: "2026-11-30",
    kind: "government",
    supports:
      "Cubs arrive in Mesa in 1952 at Rendezvous Park; leave after 1965; first Hohokam ballpark opens in 1977; Cubs return in 1979; Hohokam rebuilt in 1997; Cubs' last Hohokam season 2013; A's at Hohokam from 2015.",
  },
  {
    id: "catalina-cubs",
    title: "The Chicago Cubs on Catalina Island",
    publisher: "Love Catalina (Catalina Island Tourism Authority)",
    url: "https://www.lovecatalina.com/blog/post/the-chicago-cubs-on-catalina-island",
    checked: "2026-11-30",
    kind: "reference",
    supports:
      "Catalina’s account of the Cubs’ spring training years before they moved to Mesa.",
  },
  {
    id: "springtrainingonline-cubs",
    title: "Chicago Cubs spring training history",
    publisher: "Spring Training Online",
    url: "https://www.springtrainingonline.com/teams/chicago-cubs.htm",
    checked: "2026-11-30",
    kind: "reference",
    supports: "Cubs' Scottsdale years between their two Mesa eras.",
  },
  {
    id: "boysofspring-wwest",
    title: "Wrigleyville West",
    publisher: "Boys of Spring, Oct. 2010",
    url: "https://boysofspring.com/wrigleyville-west/",
    checked: "2026-11-30",
    kind: "news",
    supports:
      "The 2010 Wrigleyville West concept for a Chicago-themed district around a new Cubs ballpark; renderings released before the vote.",
  },
  {
    id: "ballparkdigest-wwest",
    title: "Wrigleyville West on hold",
    publisher: "Ballpark Digest, Feb. 2011",
    url: "https://ballparkdigest.com/wrigleyville-west/",
    checked: "2026-11-30",
    kind: "news",
    supports:
      "In February 2011 the Cubs said the retail district would wait until after the ballpark opened, if it happened at all.",
  },
  {
    id: "ballotpedia-prop420",
    title: "Mesa Bed Tax Increase, Cactus League Stadium (November 2010)",
    publisher: "Ballotpedia",
    url: "https://ballotpedia.org/Mesa_Bed_Tax_Increase,_Cactus_League_Stadium_(November_2010)",
    checked: "2026-11-30",
    kind: "reference",
    supports:
      "Mesa voters approved the ballpark measure (Proposition 420) on Nov. 2, 2010 with about 63% in favor.",
  },
  {
    id: "wikipedia-sloan",
    title: "Sloan Park",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Sloan_Park",
    checked: "2026-11-30",
    kind: "reference",
    supports:
      "Groundbreaking July 11, 2012; address; capacity; Cactus League season attendance record of 250,893 in 2019; other tenants.",
  },
  {
    id: "populous-sloan",
    title: "Chicago Cubs Spring Training Complex",
    publisher: "Populous",
    url: "https://populous.com/projects/chicago-cubs-spring-training-complex",
    checked: "2026-11-30",
    kind: "industry",
    supports: "Populous designed the ballpark and complex.",
  },
  {
    id: "baseballparks-mock",
    title: "Sloan Park in-depth review",
    publisher: "Joe Mock, BaseballParks.com",
    url: "https://baseballparks.com/indepth/mesacubspark/",
    checked: "2026-11-30",
    kind: "reference",
    supports:
      "Field faces northeast; field sits below street level; complex streets named Clark, Sheffield and Waveland; cost breakdown ($84M complex within $99M project).",
  },
  {
    id: "ktar-2014",
    title: "Mesa officials have high expectations for Cubs Park",
    publisher: "KTAR News, Jan. 2014",
    url: "https://ktar.com/arizona-news/mesa-officials-have-high-expectations-for-cubs-park",
    checked: "2026-11-30",
    kind: "news",
    supports:
      "Riverview Park reopening event with an estimated 30,000 attendees; city's use of the Wrigleyville name; hotel plans.",
  },
  // Hotels & neighborhood
  {
    id: "hospitality-design-sheraton",
    title: "Starwood opens Sheraton Mesa Hotel at Wrigleyville West",
    publisher: "Hospitality Design, April 2015",
    url: "https://hospitalitydesign.com/news/hotels-resorts/starwood-opens-sheraton-mesa-hotel-at-wrigleyville-west/",
    checked: "2026-11-30",
    kind: "industry",
    supports: "Sheraton opened in April 2015 with 180 rooms.",
  },
  {
    id: "hoteldesigns-sheraton",
    title: "Sheraton Hotels opens new hotel in the East Valley of Phoenix",
    publisher: "Hotel Designs, 2015",
    url: "https://hoteldesigns.net/industry-news/sheraton-hotels-opens-new-hotel-in-the-east-valley-of-phoenix-arizona/",
    checked: "2026-11-30",
    kind: "industry",
    supports: "Sheraton room count, meeting space and four-story design.",
  },
  {
    id: "marriott-sheraton-dining",
    title: "Sheraton Mesa Hotel at Wrigleyville West: dining",
    publisher: "Marriott",
    url: "https://www.marriott.com/en-us/hotels/phxww-sheraton-mesa-hotel-at-wrigleyville-west/dining/",
    checked: "2026-11-30",
    kind: "official",
    supports:
      "On-site Stats sports bar and grill and pool bar. Hours and status change; check before visiting.",
  },
  {
    id: "travelweekly-courtyard",
    title: "Courtyard Mesa at Wrigleyville West",
    publisher: "Travel Weekly",
    url: "https://www.travelweekly.com/Hotels/Mesa-AZ/Courtyard-Mesa-at-Wrigleyville-West-p56506277",
    checked: "2026-11-30",
    kind: "industry",
    supports: "129 rooms over four floors; built in 2020.",
  },
  {
    id: "mesa-chamber-courtyard",
    title: "Courtyard by Marriott Mesa at Wrigleyville West",
    publisher: "Mesa Chamber of Commerce",
    url: "https://business.mesachamber.org/list/Details/courtyard-by-marriott-mesa-at-wrigleyville-west-3990244",
    checked: "2026-11-30",
    kind: "industry",
    supports: "Courtyard is across the street from Sloan Park.",
  },
  {
    id: "hyatt-place-faq",
    title: "Hyatt Place Phoenix/Mesa FAQs",
    publisher: "Hyatt",
    url: "https://www.hyatt.com/hyatt-place/en-US/phxzm-hyatt-place-phoenix-mesa/faqs",
    checked: "2026-11-30",
    kind: "official",
    supports: "Hotel describes Sloan Park as within walking distance.",
  },
  {
    id: "mesa-riverview-park",
    title: "Riverview Park",
    publisher: "City of Mesa",
    url: "https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Parks-Facilities/Riverview-Park",
    checked: "2026-11-30",
    kind: "government",
    supports:
      "Address, 155 acres, fishing lake, splash pad, playground with climbing tower, hours.",
  },
  {
    id: "wikipedia-mesa-riverview",
    title: "Mesa Riverview",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Mesa_Riverview",
    checked: "2026-11-30",
    kind: "reference",
    supports: "Shopping center address and 2007 opening.",
  },
  {
    id: "selectmesa-riverview",
    title: "Riverview District",
    publisher: "City of Mesa Office of Economic Development",
    url: "https://selectmesa.com/business-districts-maps/riverview-district/",
    checked: "2026-11-30",
    kind: "government",
    supports:
      "The Riverview District is anchored by UNION and Wrigleyville West; current Mesa Riverview tenants.",
  },
  {
    id: "harvard-union",
    title: "UNION at Riverview",
    publisher: "Harvard Investments",
    url: "https://harvardinvestments.com/assets/union-at-riverview/",
    checked: "2026-11-30",
    kind: "industry",
    supports:
      "UNION office campus: Building One completed; further buildings planned.",
  },
  {
    id: "azbigmedia-union",
    title: "Mesa picks Lincoln and Harvard to build 1.35M SF UNION",
    publisher: "AZ Big Media, 2018",
    url: "https://azbigmedia.com/real-estate/commercial-real-estate/construction/mesa-picks-lincoln-and-harvard-to-build-1-35m-sf-union/",
    checked: "2026-11-30",
    kind: "news",
    supports:
      "City of Mesa selected developers for the UNION office project on city land next to the ballpark.",
  },
  // Geography & routing
  {
    id: "osm",
    title: "OpenStreetMap",
    publisher: "OpenStreetMap contributors",
    url: "https://www.openstreetmap.org/copyright",
    checked: "2026-11-30",
    kind: "data",
    supports:
      "Map geometry, place coordinates and the walking network used for walking-time estimates. Data available under the Open Database License.",
  },
  {
    id: "osrm",
    title: "OSRM routing engine",
    publisher: "Project OSRM",
    url: "https://project-osrm.org/",
    checked: "2026-11-30",
    kind: "data",
    supports:
      "Drive-time estimates (no traffic) between Sloan Park, the airports and other Cactus League ballparks.",
  },
  {
    id: "phx-sky-train",
    title: "PHX Sky Train",
    publisher: "Phoenix Sky Harbor International Airport",
    url: "https://www.skyharbor.com/ground-transportation/phx-sky-train/",
    checked: "2026-11-30",
    kind: "government",
    supports:
      "The free PHX Sky Train connects the terminals and the Rental Car Center with Valley Metro Rail at 44th and Washington streets.",
  },
  {
    id: "valley-metro",
    title: "Valley Metro trip planning",
    publisher: "Valley Metro",
    url: "https://www.valleymetro.org/",
    checked: "2026-11-30",
    kind: "government",
    supports:
      "Official source for light rail and bus schedules (Sycamore/Main St station, Route 96).",
  },
];

export const sourceById = Object.fromEntries(
  sources.map((s) => [s.id, s]),
) as Record<string, Source>;
