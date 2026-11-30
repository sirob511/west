import { mapPlaces, categories, areaLabels } from "@/lib/places";
import { Wordmark } from "@/components/brand/Wordmark";
import { ExternalLink } from "@/components/ui/ExternalLink";
export const metadata = {
  title: "Wrigleyville West — Printable Destination Map",
  robots: { index: false, follow: true },
};
const nudges: Record<string, [number, number]> = {
  courtyard: [-9, 27],
  sheraton: [13, -22],
  "performance-center": [0, 13],
};
const notes: Record<string, string> = {
  "sloan-park":
    "Cubs games · four entry gates · concessions, team store and accessible seating. Game tickets and current entry policies apply.",
  "practice-main":
    "Main fields across Clark Street. Check current public access; workouts and autograph opportunities vary.",
  "practice-west":
    "Public practice fields 3–6. Follow current signs and staff instructions. 2027 workout times are not yet confirmed.",
  "performance-center":
    "Private clubhouse and training facility. Shown only as a navigation landmark; no public access.",
  courtyard:
    "Hotel · Bistro breakfast and coffee · pool for guests. Check rooms, dining hours and pet restrictions with the hotel.",
  sheraton:
    "Hotel · Stats Sports Grill · pools for guests. Check restaurant hours, rooms and pet restrictions with the hotel.",
  "riverview-park":
    "Lake · shaded playground · seasonal splash pad · picnic areas · restrooms · walking paths. Check closures and park rules.",
  "mesa-riverview":
    "Restaurants · groceries · shops · cinema. Check the individual business before heading over. Any shuttle requires a current-season check.",
  "bass-pro":
    "Outdoor-sports retailer and navigation landmark. Check store hours directly.",
  "hyatt-place":
    "Another hotel option, farther from the ballpark. Factor the longer walk or a ride into your stay.",
};
export default function PrintableMap() {
  return (
    <div className="destination-print">
      <section className="map-sheet">
        <header>
          <div>
            <p className="eyebrow">
              Mesa, Arizona · An independent destination guide
            </p>
            <h1>
              Wrigleyville <em>West.</em>
            </h1>
            <p>
              The ballpark. The backfields. Your home base. Everything around
              them.
            </p>
          </div>
          <Wordmark />
        </header>
        <svg
          className="destination-map-svg"
          viewBox="0 0 1600 871"
          role="img"
          aria-labelledby="pdf-map-title pdf-map-desc"
        >
          <title id="pdf-map-title">Wrigleyville West destination map</title>
          <desc id="pdf-map-desc">
            Numbered map of ten places including Sloan Park, practice fields,
            three hotels, Riverview Park and Mesa Riverview. The following page
            lists each place, address and visitor facilities.
          </desc>
          <image
            href="/maps/wrigleyville-west-base.svg"
            width="1600"
            height="871"
          />
          {areaLabels.map((l) => (
            <text
              key={l.text}
              x={l.x * 16}
              y={l.y * 8.71}
              textAnchor="middle"
              className="pdf-area-label"
            >
              {l.text}
            </text>
          ))}
          {mapPlaces.map((p, i) => {
            const [dx, dy] = nudges[p.id] ?? [0, 0];
            const x = p.x * 16,
              y = p.y * 8.71;
            return (
              <g key={p.id}>
                <line
                  x1={x}
                  y1={y}
                  x2={x + dx}
                  y2={y + dy}
                  stroke="#253f35"
                  strokeWidth="3"
                />
                <circle
                  cx={x + dx}
                  cy={y + dy}
                  r="22"
                  fill={categories[p.category].color}
                  stroke="#faf8f0"
                  strokeWidth="4"
                />
                <text
                  x={x + dx}
                  y={y + dy + 1}
                  dominantBaseline="central"
                  textAnchor="middle"
                  fill="#fff"
                  fontSize="21"
                  fontWeight="700"
                  fontFamily="Arial, sans-serif"
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
          <g transform="translate(1535 75)">
            <circle r="37" fill="#faf8f0" stroke="#253f35" strokeWidth="2" />
            <text textAnchor="middle" y="-8" fontSize="19" fontWeight="700">
              N
            </text>
            <path d="M0 0L-10 23L0 16L10 23Z" fill="#995133" />
          </g>
          <g transform="translate(1300 806)">
            <rect
              x="-20"
              y="-27"
              width="260"
              height="68"
              rx="5"
              fill="#faf8f0"
            />
            <path
              d="M0 0v10h210V0M105 4v6"
              fill="none"
              stroke="#253f35"
              strokeWidth="3"
            />
            <text x="105" y="30" textAnchor="middle" fontSize="17">
              ≈ ¼ mile / 400 m
            </text>
          </g>
        </svg>
        <footer>
          <p>
            <strong>
              Turn the page for the numbered places & facilities key.
            </strong>
            <br />
            Walking times are estimates from Sloan Park. Map pins identify
            places, not entrance or accessibility routes.
          </p>
          <p>
            Geography ©{" "}
            <ExternalLink href="https://www.openstreetmap.org/copyright">
              OpenStreetMap contributors
            </ExternalLink>{" "}
            · ODbL
            <br />
            Map data: November 30, 2026 · wrigleyvillewest.org/neighborhood
          </p>
        </footer>
      </section>
      <section className="map-sheet map-key-sheet">
        <header>
          <div>
            <p className="eyebrow">Keep this with your trip</p>
            <h2>Your Wrigleyville West field guide.</h2>
            <p>
              Match these numbers to the map. Confirm current access and opening
              hours before you go.
            </p>
          </div>
        </header>
        <div className="pdf-place-key">
          {mapPlaces.map((p, i) => (
            <article key={p.id}>
              <span style={{ background: categories[p.category].color }}>
                {i + 1}
              </span>
              <div>
                <h3>{p.name}</h3>
                <p className="pdf-address">{p.address}</p>
                <p>{notes[p.id]}</p>
                <strong>
                  {p.public
                    ? p.walk
                      ? `About ${p.walk.minutes} min walk · ${p.walk.miles} mi from Sloan Park`
                      : "Start here"
                    : "Private facility · no public entry"}
                </strong>
              </div>
            </article>
          ))}
        </div>
        <div className="pdf-trip-notes">
          <div>
            <h3>Arriving in Mesa</h3>
            <p>
              Phoenix Sky Harbor (PHX): about 15 minutes driving to the Sloan
              Park area without traffic. Phoenix–Mesa Gateway (AZA): about 35
              minutes. Allow time for pickup and game-day congestion.
            </p>
          </div>
          <div>
            <h3>Before the day gets going</h3>
            <p>
              Bring water and sun protection. Stay on public routes, follow
              signs and check the club’s current game and practice information.
              Park facilities may close for maintenance; hotel pools are for
              guests.
            </p>
          </div>
        </div>
        <footer>
          <p>
            Independent destination guide · wrigleyvillewest.org
            <br />
            Not affiliated with, sponsored by or endorsed by the Chicago Cubs,
            MLB or Sloan Park.
          </p>
          <p>
            Sources & updates: wrigleyvillewest.org/sources
            <br />
            Route estimates: OpenStreetMap / Project OSRM · Reviewed November
            30, 2026
          </p>
        </footer>
      </section>
    </div>
  );
}
