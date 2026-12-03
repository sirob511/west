/** Activate a partner only after replacing its URL with an approved affiliate URL.
 * Each link's disclosure and rel attribute follow this single source of truth.
 * Never append invented partner IDs or present unverified rates/availability. */
export type BookingLink = {
  href: string;
  provider: string;
  affiliate: boolean;
};
export const bookingLinks: Record<
  "courtyard" | "sheraton" | "hyatt" | "homewood" | "hilton-garden" | "fairfield" | "towneplace" | "tickets",
  BookingLink
> = {
  courtyard: {
    href: "https://www.marriott.com/en-us/hotels/phxce-courtyard-mesa-at-wrigleyville-west/overview/",
    provider: "Marriott",
    affiliate: false,
  },
  sheraton: {
    href: "https://www.marriott.com/en-us/hotels/phxww-sheraton-mesa-hotel-at-wrigleyville-west/overview/",
    provider: "Marriott",
    affiliate: false,
  },
  hyatt: {
    href: "https://www.hyatt.com/hyatt-place/en-US/phxzm-hyatt-place-phoenix-mesa",
    provider: "Hyatt",
    affiliate: false,
  },
  homewood: {
    href: "https://www.hilton.com/en/hotels/phxtuhw-homewood-suites-phoenix-tempe-asu-area/",
    provider: "Hilton",
    affiliate: false,
  },
  "hilton-garden": {
    href: "https://www.hilton.com/en/hotels/phxaagi-hilton-garden-inn-phoenix-tempe-asu-area/",
    provider: "Hilton",
    affiliate: false,
  },
  fairfield: {
    href: "https://www.marriott.com/en-us/hotels/phxfe-fairfield-inn-and-suites-tempe/overview/",
    provider: "Marriott",
    affiliate: false,
  },
  towneplace: {
    href: "https://www.marriott.com/en-us/hotels/phxpe-towneplace-suites-tempe/overview/",
    provider: "Marriott",
    affiliate: false,
  },
  tickets: {
    href: "https://www.mlb.com/cubs/sloan-park/tickets/single-game",
    provider: "the official ticket site",
    affiliate: false,
  },
};
export type BookingKey = keyof typeof bookingLinks;
