import { homeGames } from "@/data/schedule";

// Static iCalendar feed of Cubs home games at Sloan Park, generated from the schedule data.
const pad = (n: number) => String(n).padStart(2, "0");

function toUtcStamp(date: string, localTime: string) {
  // localTime like "1:05 p.m." in Arizona (UTC-7, no DST)
  const m = localTime.match(/^(\d{1,2}):(\d{2}) ([ap])\.m\.$/);
  if (!m) return null;
  let h = Number(m[1]) % 12;
  if (m[3] === "p") h += 12;
  const [y, mo, d] = date.split("-").map(Number);
  const utc = new Date(Date.UTC(y, mo - 1, d, h + 7, Number(m[2])));
  const stamp = (t: Date) =>
    `${t.getUTCFullYear()}${pad(t.getUTCMonth() + 1)}${pad(t.getUTCDate())}T${pad(t.getUTCHours())}${pad(t.getUTCMinutes())}00Z`;
  return { start: stamp(utc), end: stamp(new Date(utc.getTime() + 3 * 3600 * 1000)) };
}

// RFC 5545: fold content lines longer than 75 octets.
const fold = (line: string) => {
  const out: string[] = [];
  let rest = line;
  while (Buffer.byteLength(rest) > 75) {
    let cut = 74;
    while (Buffer.byteLength(rest.slice(0, cut)) > 74) cut--;
    out.push(rest.slice(0, cut));
    rest = " " + rest.slice(cut);
  }
  out.push(rest);
  return out.join("\r\n");
};

const escape = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");

export function GET() {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//WrigleyvilleWest.org//Cubs Spring Training 2027//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Cubs at Sloan Park · Spring 2027",
    "X-WR-TIMEZONE:America/Phoenix",
  ];
  for (const g of homeGames) {
    const t = g.localTime ? toUtcStamp(g.date, g.localTime) : null;
    const day = g.date.replace(/-/g, "");
    lines.push(
      "BEGIN:VEVENT",
      `UID:${g.id}-2027@wrigleyvillewest.org`,
      "DTSTAMP:20261202T000000Z",
      ...(t ? [`DTSTART:${t.start}`, `DTEND:${t.end}`] : [`DTSTART;VALUE=DATE:${day}`]),
      `SUMMARY:${escape(`Cubs vs. ${g.opponent} (Sloan Park)`)}`,
      "LOCATION:Sloan Park\\, 2330 W. Rio Salado Pkwy.\\, Mesa\\, AZ 85201",
      `DESCRIPTION:${escape(
        "Spring training game. Start time is provisional until confirmed by the Cubs; check mlb.com/cubs before you go. MLB lockout may affect these dates. Status: https://wrigleyvillewest.org/spring-training/2027/updates From WrigleyvilleWest.org, an independent visitor guide not affiliated with the Cubs or MLB.",
      )}`,
      "URL:https://wrigleyvillewest.org/spring-training/2027",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return new Response(lines.map(fold).join("\r\n") + "\r\n", {
    headers: {
      "content-type": "text/calendar; charset=utf-8",
      "content-disposition": 'attachment; filename="cubs-spring-training-2027.ics"',
    },
  });
}
