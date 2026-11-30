// "A day at spring training": an illustrated, scorecard-style sequence.
// Times are general guidance from the club's 2026 guide, not a schedule.
const steps = [
  {
    when: "Morning",
    title: "Watch a workout",
    body: "On many non-game days in 2026, practices on the public fields started around 9 a.m. Fields 3–6 at the west end are the best place to watch batting practice.",
    icon: "sunrise",
  },
  {
    when: "90 min before",
    title: "Gates open",
    body: "Get there early if you want a good spot on the lawn. Bring an empty water bottle to fill up inside, and put sunscreen on before you leave, since aerosol sprays aren't allowed.",
    icon: "gate",
  },
  {
    when: "Afternoon",
    title: "First pitch",
    body: "Most games are in the early afternoon. Stars may play only a few innings, and that's when you'll see the prospects you'll be reading about later.",
    icon: "ball",
  },
  {
    when: "After the game",
    title: "Run the bases",
    body: "After Sunday home games, kids 13 and under can run the bases if the weather cooperates. Listen for the announcement during the game.",
    icon: "bases",
  },
  {
    when: "Evening",
    title: "Desert sundown",
    body: "Walk over to Riverview Park, head back to the hotel pool, or watch the sun go down over the Valley.",
    icon: "sunset",
  },
] as const;

function StepIcon({ icon }: { icon: (typeof steps)[number]["icon"] }) {
  const s = { stroke: "#22252b", strokeWidth: 2.5, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden>
      <circle cx="32" cy="32" r="30" fill={icon === "sunset" ? "#1c3550" : "#f7ddb5"} stroke="#22252b" strokeWidth="2.5" />
      {icon === "sunrise" && (
        <g>
          <path d="M14 40 a18 18 0 0 1 36 0" fill="#f2b05e" stroke="#22252b" strokeWidth="2.5" />
          <path d="M8 40 h48 M32 14 v6 M16 22 l4 4 M48 22 l-4 4" {...s} />
          <path d="M14 46 h36" stroke="#3d5a40" strokeWidth="5" />
        </g>
      )}
      {icon === "gate" && (
        <g>
          <path d="M18 48 V26 a14 14 0 0 1 28 0 V48" fill="#a9452a" stroke="#22252b" strokeWidth="2.5" />
          <path d="M24 48 V30 a8 8 0 0 1 16 0 V48" fill="#fbf4e4" stroke="#22252b" strokeWidth="2.5" />
          <path d="M14 48 h36" {...s} />
        </g>
      )}
      {icon === "ball" && (
        <g>
          <circle cx="32" cy="32" r="15" fill="#fbf4e4" stroke="#22252b" strokeWidth="2.5" />
          <path d="M22 21 q6 11 0 22 M42 21 q-6 11 0 22" stroke="#8e2f24" strokeWidth="2" fill="none" />
          <path d="M23 25 l3 -1 M24 31 l3 0 M23 37 l3 1 M41 25 l-3 -1 M40 31 l-3 0 M41 37 l-3 1" stroke="#8e2f24" strokeWidth="1.6" />
        </g>
      )}
      {icon === "bases" && (
        <g>
          <path d="M32 48 L16 32 L32 16 L48 32 Z" fill="#6f9a57" stroke="#22252b" strokeWidth="2.5" />
          <rect x="28" y="12" width="8" height="8" fill="#fbf4e4" stroke="#22252b" strokeWidth="2" transform="rotate(45 32 16)" />
          <rect x="44" y="28" width="8" height="8" fill="#fbf4e4" stroke="#22252b" strokeWidth="2" transform="rotate(45 48 32)" />
          <rect x="12" y="28" width="8" height="8" fill="#fbf4e4" stroke="#22252b" strokeWidth="2" transform="rotate(45 16 32)" />
          <path d="M30 46 l2 4 l2 -4 Z" fill="#fbf4e4" stroke="#22252b" strokeWidth="2" />
        </g>
      )}
      {icon === "sunset" && (
        <g>
          <circle cx="40" cy="38" r="10" fill="#f2b05e" />
          <path d="M6 44 L18 34 L26 38 L36 30 L46 38 L58 34 V58 H6 Z" fill="#a9452a" />
          <rect x="18" y="20" width="4" height="26" rx="2" fill="#3d5a40" />
          <path d="M18 34 h-5 v-6 M22 30 h4 v-5" stroke="#3d5a40" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="16" cy="14" r="1.2" fill="#fbf4e4" />
          <circle cx="48" cy="16" r="1.2" fill="#fbf4e4" />
        </g>
      )}
    </svg>
  );
}

export function FanDay() {
  return (
    <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
      {steps.map((s, i) => (
        <li key={s.title} className="relative lg:px-4 lg:first:pl-0 lg:last:pr-0">
          {i < steps.length - 1 ? (
            <span aria-hidden className="absolute left-16 right-0 top-8 hidden border-t-2 border-dashed border-sand-deep lg:block" />
          ) : null}
          <div className="relative flex items-start gap-4 lg:block">
            <StepIcon icon={s.icon} />
            <div className="lg:mt-4">
              <p className="label text-[0.72rem] text-terracotta">{s.when}</p>
              <h3 className="display text-xl font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
