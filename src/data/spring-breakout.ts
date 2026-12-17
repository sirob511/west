export const springBreakoutChecked = "2026-12-17";
export const springBreakoutSource = "https://statsapi.mlb.com/api/v1/schedule?sportId=21&leagueId=590&startDate=2027-03-08&endDate=2027-03-19";

type BreakoutGame = {
  id: number;
  date: string;
  away: string;
  home: string;
  venue: string;
  city: string;
  firstPitch: string | null;
  ticket?: string;
  ticketLabel?: string;
};

// Keep this separate from the Cubs' regular schedule and calendar export.
// MLB's startTimeTBD flag takes precedence over placeholder timestamps.
export const springBreakoutGames: BreakoutGame[] = [
  { id: 868580, date: "2027-03-09", away: "Angels prospects", home: "Cubs prospects", venue: "Sloan Park", city: "Mesa", firstPitch: null, ticket: "https://www.mlb.com/cubs/sloan-park/tickets/single-game", ticketLabel: "Cubs ticket info" },
  { id: 868583, date: "2027-03-08", away: "Reds prospects", home: "Guardians prospects", venue: "Goodyear Ballpark", city: "Goodyear", firstPitch: null, ticket: "https://www.axs.com/events/1645353/spring-breakout-cincinnati-reds-at-cleveland-guardians-tickets" },
  { id: 868584, date: "2027-03-08", away: "Mariners prospects", home: "Padres prospects", venue: "Peoria Sports Complex", city: "Peoria", firstPitch: null },
  { id: 868582, date: "2027-03-08", away: "Royals prospects", home: "Rangers prospects", venue: "Surprise Stadium", city: "Surprise", firstPitch: null },
  { id: 868578, date: "2027-03-08", away: "Rockies prospects", home: "Brewers prospects", venue: "American Family Fields of Phoenix", city: "Phoenix", firstPitch: null, ticket: "https://www.axs.com/events/1728423/spring-training-colorado-rockies-prospects-at-milwaukee-brewers-prospe-tickets" },
  { id: 868579, date: "2027-03-09", away: "Athletics prospects", home: "Giants prospects", venue: "Scottsdale Stadium", city: "Scottsdale", firstPitch: null, ticket: "https://www.mlb.com/giants/tickets/spring-training", ticketLabel: "Giants ticket info" },
  { id: 868581, date: "2027-03-09", away: "White Sox prospects", home: "Dodgers prospects", venue: "Camelback Ranch", city: "Glendale", firstPitch: null, ticket: "https://www.mlb.com/camelback-ranch/tickets/single-game-tickets" },
];

export const springBreakoutLaterRounds = [
  { date: "2027-03-12", label: "Quarterfinals", matchups: "D-backs prospects vs. TBD; three other matchups TBD" },
  { date: "2027-03-16", label: "Semifinals", matchups: "Two matchups TBD" },
  { date: "2027-03-19", label: "Arizona final", matchups: "Matchup TBD" },
];
