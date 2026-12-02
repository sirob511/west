// Ballpark facts and visitor policies.
// Policies are from the Cubs' 2026 spring season guide. They are re-checked each season
// and labeled with the season they apply to.
export const POLICY_SEASON = 2026;

export const ballparkFacts = [
  { label: "Opened", value: "Feb. 2014", note: "First game Feb. 27, 2014", sources: ["mlb-debut-2014"] },
  { label: "Capacity", value: "≈15,000", note: "Seats plus lawn. The largest in the Cactus League", sources: ["wikipedia-sloan", "cubs-dedication-2014"] },
  { label: "Designed by", value: "Populous", note: "Built with Hunt Construction", sources: ["populous-sloan", "cubs-dedication-2014"] },
  { label: "Field faces", value: "Northeast", note: "Home plate sits in the southwest corner", sources: ["baseballparks-mock", "osm"] },
  { label: "Surface", value: "Natural grass", note: "The field sits below street level", sources: ["wikipedia-sloan", "baseballparks-mock"] },
  { label: "Owner", value: "City of Mesa", note: "Funded through the 2010 Proposition 420", sources: ["wikipedia-sloan", "ballotpedia-prop420"] },
] as const;

export const wrigleyEchoes = [
  {
    title: "A brick backstop",
    body: "The wall behind home plate is brick, the same detail fans know from the North Side.",
  },
  {
    title: "A green scoreboard and clock",
    body: "The outfield scoreboard is green with a clock on top. It nods to Wrigley's famous board without copying it.",
  },
  {
    title: "Street names from home",
    body: "The streets around the ballpark are named Clark, Sheffield and Waveland, so your directions can sound like they came from Chicago.",
  },
  {
    title: "A marquee of its own",
    body: "There's a replica of the famous Wrigley Field marquee, and fans can arrange to have a name shown on it.",
  },
  {
    title: "Arched light towers",
    body: "The light towers have arched steel frames, a design choice the club tied to its Chicago home when the park opened.",
  },
  {
    title: "No ivy (yet)",
    body: "The outfield walls don't have the famous ivy. The club said in 2014 that it was trying, but desert summers are hard on it.",
  },
];

export type SeatingArea = {
  name: string;
  where: string;
  feel: string;
  shade: string;
};

// Shade notes paraphrase the club's own general guidance only. Shade is never guaranteed.
export const seatingAreas: SeatingArea[] = [
  {
    name: "Infield Reserved",
    where: "Reserved seating around the infield.",
    feel: "A good all-around view of the game, and the steadiest relief from the sun.",
    shade: "The club says most of these seats are shaded for the whole game.",
  },
  {
    name: "Infield Box",
    where: "The seats closest to the field around the infield.",
    feel: "Up close to the action, the dugouts and the players.",
    shade: "Many seats start in the sun and move into shade as the afternoon goes on.",
  },
  {
    name: "Outfield Reserved",
    where: "Fixed seats farther down the lines, toward the outfield.",
    feel: "Seats down the lines, looking across the field.",
    shade: "Many seats get shade later in the game.",
  },
  {
    name: "Lawn (berm)",
    where: "The grass hill that wraps the outfield. It's general admission.",
    feel: "Bring a blanket and spread out. It's the classic spring training experience, and a favorite with families.",
    shade: "Plan to be in full sun. Blankets and towels are allowed; chairs are not.",
  },
  {
    name: "Budweiser Rooftop",
    where: "A raised deck over the outfield with high-tops and some fixed seats.",
    feel: "A social space with stools and TVs. Seats are first come, first served.",
    shade: "The club says there's some shade, but it's mostly sunny.",
  },
  {
    name: "Party decks",
    where: "Group spaces. When the park opened they were on the first-base side, the third-base side, and near the Right Field Gate.",
    feel: "Best for groups and organized outings. Booked through the club.",
    shade: "Varies by deck.",
  },
];

export const gates = [
  { name: "Home Plate Gate", side: "Southwest", note: "Has the reverse ATM, where you can turn cash into a payment card." },
  { name: "First Base Gate", side: "South", note: "Fan Services is just inside. The free game-day shuttles stop here." },
  { name: "Right Field Gate", side: "Southeast", note: "Closest to the rideshare zone across Sheffield Ave. The smoking area is nearby." },
  { name: "Center Field Gate", side: "North", note: "North-side entrance near the outfield. Follow current signage for accessible shuttle stops." },
];

export type Policy = { topic: string; rule: string; tip?: string };

export const policies: Policy[] = [
  {
    topic: "Bags",
    rule: "No bags or backpacks bigger than 16 × 16 × 8 inches, and no hard-sided coolers of any size. Smaller purses, drawstring bags, fanny packs and soft coolers are fine. Medical and diaper bags are exempt.",
    tip: "It isn't a clear-bag policy, but every bag is inspected. A small, simple bag gets you through fastest. There's no bag check, so leave luggage at the hotel.",
  },
  {
    topic: "Tickets and entry",
    rule: "Tickets are mobile only, in the MLB Ballpark app, and there's no will call. Everyone walks through a metal detector. Once you leave, you can't come back in.",
    tip: "Load your tickets in the app before you leave the hotel, so they're ready when you reach the gate.",
  },
  {
    topic: "Gates",
    rule: "Gates open 90 minutes before first pitch.",
    tip: "If you want a good spot on the lawn, be there when the gates open.",
  },
  {
    topic: "Payment",
    rule: "The whole ballpark is cashless, including parking, food and the team shop. Cards and mobile wallets are accepted. If you only have cash, use the reverse ATM inside the Home Plate Gate.",
  },
  {
    topic: "Food and water",
    rule: "You can bring factory-sealed plastic water bottles and empty refillable bottles. A personal amount of food in a small bag is also allowed. Glass, cans and alcohol are not. There are refill stations by the restrooms.",
    tip: "Bring an empty bottle and fill it up inside. It's the easiest way to keep drinking water on a hot afternoon.",
  },
  {
    topic: "Sunscreen",
    rule: "Aerosol cans aren't allowed, and that includes spray sunscreen.",
    tip: "Put sunscreen on before you leave, and bring lotion if you need more. The official guide only bans aerosols, so check at the gate if you're not sure.",
  },
  {
    topic: "Chairs, umbrellas and strollers",
    rule: "Folding and lawn chairs aren't allowed. Small collapsible umbrellas are fine, but not ones with metal tips or bigger than 10 inches when folded. Strollers must collapse to fit under a seat or lie flat on the grass.",
  },
  {
    topic: "Smoking",
    rule: "You can only smoke in the designated area near the Right Field Gate.",
  },
  {
    topic: "Parking",
    rule: "Game-day parking is paid, cashless and first come, first served. The lots open four hours before the game. Accessible parking is in the Blue and Yellow Lots, and a free golf-cart shuttle runs from several lots to the gates. Parking is free on days with workouts but no game.",
    tip: "Budget about $12–$20 per car per game day, based on 2026 visitor guidance. 2027 rates are not confirmed. Expect to pay by card.",
  },
];
