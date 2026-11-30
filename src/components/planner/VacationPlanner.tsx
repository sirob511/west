"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { experiences } from "@/data/experiences";
import { games, longDate, driveTo } from "@/data/schedule";
import { dateAfter, readSharedTrip, tripQuery } from "@/lib/trip";
import { useTrip, updateTrip } from "./trip-store";
import { SaveExperience } from "./SaveExperience";
import { BookingLink } from "@/components/ui/BookingLink";
export function VacationPlanner() {
  const trip = useTrip();
  const [share, setShare] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => {
    const shared = readSharedTrip(window.location.search);
    if (shared) updateTrip(shared);
  }, []);
  const has = (id: (typeof experiences)[number]["id"]) =>
    trip.experiences.includes(id);
  const dates = Array.from({ length: trip.days }, (_, i) =>
    dateAfter(trip.arrival, i),
  );
  const totalGames = games.filter(
    (g) => dates.includes(g.date) && g.home,
  ).length;
  async function copyTrip() {
    const url = `${window.location.origin}/my-trip?${tripQuery(trip)}`;
    setShare(url);
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Trip link copied. It includes these dates and choices.");
    } catch {
      setMessage("Select and copy the trip link below.");
    }
  }
  return (
    <div className="planner-layout">
      <aside className="planner-controls" aria-label="Trip preferences">
        <p className="eyebrow">01 / Make it yours</p>
        <h2>Your kind of getaway.</h2>
        <label htmlFor="arrival">First day in Mesa</label>
        <input
          id="arrival"
          type="date"
          min="2027-01-01"
          max="2027-12-27"
          value={trip.arrival}
          onChange={(e) => {
            if (e.target.value) updateTrip({ arrival: e.target.value });
          }}
        />
        <label htmlFor="trip-days">Days to plan</label>
        <select
          id="trip-days"
          value={trip.days}
          onChange={(e) => updateTrip({ days: Number(e.target.value) })}
        >
          {[2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n} days / {n - 1} nights
            </option>
          ))}
        </select>
        <label htmlFor="trip-party">Who’s coming?</label>
        <select
          id="trip-party"
          value={trip.party}
          onChange={(e) =>
            updateTrip({ party: e.target.value as typeof trip.party })
          }
        >
          <option value="family">Family with kids</option>
          <option value="friends">Adults / friends</option>
          <option value="baseball">Baseball all day</option>
        </select>
        <fieldset>
          <legend>Getting around</legend>
          <label>
            <input
              type="radio"
              name="transport"
              value="walk"
              checked={trip.transport === "walk"}
              onChange={() => updateTrip({ transport: "walk" })}
            />{" "}
            Walk + rideshare
          </label>
          <label>
            <input
              type="radio"
              name="transport"
              value="car"
              checked={trip.transport === "car"}
              onChange={() => updateTrip({ transport: "car" })}
            />{" "}
            Rental car
          </label>
        </fieldset>
        <Link href="/do-you-need-a-car" className="text-link">
          Do we need a rental car?
        </Link>
        <p className="fine-print">
          Choices save in this browser when storage is available. Share a link
          to take them with you. This is a plan, not a reservation.
        </p>
      </aside>
      <div className="planner-results">
        <section className="trip-saved">
          <p className="eyebrow">02 / Pick your experiences</p>
          <h2>Leave room for the good stuff.</h2>
          <div className="saved-grid">
            {experiences.map((e) => (
              <div key={e.id}>
                <Link href={e.href}>{e.short}</Link>
                <SaveExperience id={e.id} />
              </div>
            ))}
          </div>
          {!trip.experiences.length && (
            <p className="planner-note">
              Your trip is a blank page. Add experiences above; the day-by-day
              view will help you fit them around the games.
            </p>
          )}
        </section>
        <section className="itinerary" aria-labelledby="itinerary-title">
          <div className="itinerary-heading">
            <div>
              <p className="eyebrow">03 / Your suggested itinerary</p>
              <h2 id="itinerary-title">{trip.days} days in Mesa.</h2>
            </div>
            <span className="walk-tag">
              {totalGames} Sloan Park {totalGames === 1 ? "game" : "games"}
            </span>
          </div>
          <p className="itinerary-context">
            {trip.transport === "walk"
              ? "Base yourself by Sloan Park. Walk locally; arrange rides for other ballparks and longer outings."
              : "Stay near your priority ballpark, then use your car for away games and wider exploring."}{" "}
            {trip.party === "family"
              ? "Keep one main outing per day and leave time for breaks."
              : trip.party === "baseball"
                ? "Pair a flexible practice morning with a game when access allows."
                : "Give the evenings as much breathing room as the afternoons."}
          </p>
          <p className="fine-print">
            Suggested full-day ideas: trim day one and the final day to your
            flight times. Game times are provisional, in Arizona time. Practice
            and signatures are never scheduled by this planner.
          </p>
          {dates.map((date, i) => {
            const dayGames = games.filter((g) => g.date === date);
            const home = dayGames.filter((g) => g.home);
            const away = dayGames.filter((g) => !g.home);
            const inSeason =
              date >= games[0].date && date <= games[games.length - 1].date;
            return (
              <article className="itinerary-day" key={date}>
                <header>
                  <span>Day {i + 1}</span>
                  <h3>{longDate(date)}</h3>
                  <small>
                    {i === 0
                      ? "Arrival day · adjust to your flight"
                      : i === dates.length - 1
                        ? "Departure day · adjust to your flight"
                        : "A day to make your own"}
                  </small>
                </header>
                <div className="day-moments">
                  <div>
                    <span className="moment-label">Start easy</span>
                    <h4>
                      {has("dog")
                        ? "A walk before baseball"
                        : (has("practice") || trip.party === "baseball") &&
                            inSeason
                          ? "Check practice, then head out"
                          : trip.party === "family" && has("family")
                            ? "A little park time"
                            : "Breakfast at your own pace"}
                    </h4>
                    <p>
                      {has("dog")
                        ? has("game") && dayGames.length > 0
                          ? "Take a cooler morning walk, then hand over to your confirmed sitter or day-care arrangement before the game."
                          : "Enjoy a cooler morning walk together. Arrange suitable care before any outing where your dog cannot join you."
                        : (has("practice") || trip.party === "baseball") &&
                            inSeason
                          ? "Check the club’s public-access information first. Treat the backfields as an option, with breakfast or park time as your backup."
                          : trip.party === "family" && has("family")
                            ? "Try the Riverview Park playground before your main outing. Check splash-pad hours if that is part of your plan."
                            : "Choose a nearby breakfast and leave enough time for your main outing."}
                    </p>
                    <Link
                      href={
                        has("dog")
                          ? "/spring-training-with-a-dog"
                          : (has("practice") || trip.party === "baseball") &&
                              inSeason
                            ? "/watch-practice"
                            : trip.party === "family" && has("family")
                              ? "/beyond-baseball"
                              : "/food-and-drink"
                      }
                    >
                      Plan the morning →
                    </Link>
                  </div>
                  <div>
                    <span className="moment-label">The main event</span>
                    {has("game") ? (
                      <>
                        {dayGames.length ? (
                          <>
                            <h4>
                              {home.length
                                ? "Cubs at Sloan Park"
                                : "The Cubs are on the road"}
                            </h4>
                            {dayGames.map((g) => (
                              <div className="itinerary-game" key={g.id}>
                                <strong>
                                  {g.home ? "vs." : "at"} {g.opponent}
                                  {g.splitSquad ? " · split squad" : ""}
                                </strong>
                                <span>
                                  {g.venue} · {g.localTime || "Time TBD"}
                                </span>
                                {!g.home && (
                                  <span>
                                    {driveTo(g.venue)
                                      ? `About ${driveTo(g.venue)!.minutes} min driving from Sloan Park without traffic. `
                                      : "Plan a separate trip to this ballpark. "}
                                    {trip.transport === "walk"
                                      ? "Arrange a ride both ways."
                                      : "Allow for parking and game-day traffic."}
                                  </span>
                                )}
                              </div>
                            ))}
                            {home.length > 0 && away.length > 0 && (
                              <p>
                                Choose one game; split squads play in different
                                places.
                              </p>
                            )}
                            <Link href="/spring-training/2027">
                              Check games & ticket links →
                            </Link>
                          </>
                        ) : (
                          <>
                            <h4>
                              {inSeason
                                ? "No Cubs game on the published schedule"
                                : "Outside the published spring schedule"}
                            </h4>
                            <p>
                              {inSeason
                                ? "Make this an exploring day, or check other Cactus League clubs directly. Practice still needs its own access check."
                                : "There are no published 2027 Cubs spring games on this date. Choose dates from February 19–March 23 for the current schedule."}
                            </p>
                            <Link
                              href={
                                inSeason
                                  ? "/beyond-baseball"
                                  : "/spring-training/2027"
                              }
                            >
                              {inSeason
                                ? "Plan an afternoon out"
                                : "Choose spring game dates"}{" "}
                              →
                            </Link>
                          </>
                        )}
                      </>
                    ) : (
                      <>
                        <h4>Keep the afternoon open</h4>
                        <p>
                          Add “Game day” above to bring the published Cubs
                          schedule into this plan, or make this an exploring
                          day.
                        </p>
                        <Link href="/beyond-baseball">
                          Explore between games →
                        </Link>
                      </>
                    )}
                  </div>
                  <div>
                    <span className="moment-label">After your outing</span>
                    <h4>
                      {has("dog")
                        ? "Back together for the evening"
                        : trip.party === "family"
                          ? "A break, then dinner"
                          : "Make an evening of it"}
                    </h4>
                    <p>
                      {has("dog")
                        ? has("game") && dayGames.length > 0
                          ? "Collect your dog before care closes. Check patio pet rules directly before choosing dinner."
                          : "Plan a relaxed evening together. Check patio pet rules directly before choosing dinner."
                        : trip.party === "family"
                          ? "Return to your room before everyone runs out of energy. Keep dinner nearby and check opening times."
                          : has("food")
                            ? "Choose a nearby dinner, or head farther afield with a ride planned home. Confirm hours before setting out."
                            : "Leave space for dinner and an unhurried evening. You do not need to fill every hour."}
                    </p>
                    <Link href="/food-and-drink">Choose a meal →</Link>
                  </div>
                </div>
                {(has("autographs") || has("gear")) &&
                  has("game") &&
                  dayGames.length > 0 && (
                    <p className="day-extra">
                      Optional at Sloan Park:{" "}
                      {has("autographs") && (
                        <Link href="/autographs">an autograph opportunity</Link>
                      )}
                      {has("autographs") && has("gear") && " · "}
                      {has("gear") && <Link href="/gear">a souvenir stop</Link>}
                      . Check access; these are optional extras, not
                      appointments.{" "}
                      {!home.length &&
                        "This is an away-game day; keep Sloan Park extras for another day if time is tight."}
                    </p>
                  )}
              </article>
            );
          })}
        </section>
        {has("stay") && (
          <section className="planner-booking">
            <div>
              <p className="eyebrow">Make the plan happen</p>
              <h2>Start with your home base.</h2>
              <p>
                Check the hotel, room type and cancellation terms for your exact
                dates.{" "}
                {has("dog") &&
                  "Confirm your dog’s acceptance and care arrangements before booking."}
              </p>
            </div>
            <div className="intro-actions">
              <BookingLink id="courtyard" className="btn btn-primary">
                Courtyard rooms ↗
              </BookingLink>
              <BookingLink id="sheraton" className="btn btn-secondary">
                Sheraton rooms ↗
              </BookingLink>
            </div>
          </section>
        )}
        <div className="trip-tools">
          <button type="button" className="btn btn-primary" onClick={copyTrip}>
            Copy trip link
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => window.print()}
          >
            Print my trip
          </button>
          <p role="status">{message}</p>
          {share && (
            <label className="share-link">
              Your trip link
              <input
                readOnly
                value={share}
                onFocus={(e) => e.target.select()}
              />
            </label>
          )}
        </div>
      </div>
    </div>
  );
}
