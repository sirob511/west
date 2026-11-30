// Original poster-style panorama: looking out from behind home plate at a desert ballpark,
// over the outfield lawn toward palms, mountains and a setting sun. Artistic, not to scale;
// no logos, signage or uniform graphics are depicted.

// Deterministic pseudo-random generator so server and client render identical markup.
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const CROWD = ["#fbf4e4", "#8e2f24", "#1c3550", "#f2b05e", "#fbf4e4", "#3d5a40", "#c9643f", "#22252b"];

function Palm({ x, y, s = 1, fill = "#2f4a35" }: { x: number; y: number; s?: number; fill?: string }) {
  // Trunk leans slightly; fronds are drawn as tapered leaves around a crown.
  const crownX = x + 6 * s, crownY = y - 120 * s;
  const fronds = [-160, -130, -100, -60, -25, 10, 35];
  return (
    <g>
      <path d={`M${x - 3 * s} ${y} Q ${x + 2 * s} ${y - 60 * s} ${crownX - 1.5 * s} ${crownY} L ${crownX + 2 * s} ${crownY} Q ${x + 6 * s} ${y - 60 * s} ${x + 3 * s} ${y} Z`} fill={fill} />
      {fronds.map((a, i) => {
        const r = ((a * Math.PI) / 180);
        const len = 42 * s;
        const ex = crownX + Math.cos(r) * len, ey = crownY + Math.sin(r) * len * 0.55 + 14 * s;
        const mx = crownX + Math.cos(r) * len * 0.5, my = crownY + Math.sin(r) * len * 0.4 - 8 * s;
        return <path key={i} d={`M${crownX} ${crownY} Q ${mx} ${my - 6 * s} ${ex} ${ey} Q ${mx} ${my + 4 * s} ${crownX} ${crownY} Z`} fill={fill} />;
      })}
    </g>
  );
}

function Saguaro({ x, y, s = 1, fill = "#2f4a35" }: { x: number; y: number; s?: number; fill?: string }) {
  const w = 9 * s;
  return (
    <g fill={fill}>
      <rect x={x - w / 2} y={y - 70 * s} width={w} height={70 * s} rx={w / 2} />
      <path d={`M${x - w / 2} ${y - 32 * s} h${-12 * s} a${4 * s} ${4 * s} 0 0 1 ${-4 * s} ${-4 * s} v${-18 * s} a${3.5 * s} ${3.5 * s} 0 0 1 ${7 * s} 0 v${13 * s} h${9 * s} Z`} />
      <path d={`M${x + w / 2} ${y - 40 * s} h${10 * s} a${3.5 * s} ${3.5 * s} 0 0 0 ${3.5 * s} ${-3.5 * s} v${-14 * s} a${3.5 * s} ${3.5 * s} 0 0 1 ${7 * s} 0 v${17 * s} a${5 * s} ${5 * s} 0 0 1 ${-5 * s} ${5 * s} h${-15.5 * s} Z`} />
    </g>
  );
}

function LightTower({ x, y, h, flip = false }: { x: number; y: number; h: number; flip?: boolean }) {
  const top = y - h;
  const d = flip ? -1 : 1;
  return (
    <g>
      <rect x={x - 3} y={top} width={6} height={h} fill="#2a3440" />
      {/* arched truss */}
      <path d={`M${x} ${top + 40} Q ${x + d * 26} ${top + 10} ${x + d * 10} ${top - 6}`} stroke="#2a3440" strokeWidth={3} fill="none" />
      <path d={`M${x} ${top + 70} Q ${x + d * 40} ${top + 30} ${x + d * 16} ${top - 6}`} stroke="#2a3440" strokeWidth={2} fill="none" />
      <rect x={x - 26 + d * 6} y={top - 26} width={52} height={22} rx={2} fill="#2a3440" />
      {Array.from({ length: 8 }).map((_, i) => (
        <circle key={i} cx={x - 20 + d * 6 + (i % 4) * 13} cy={top - 20 + Math.floor(i / 4) * 10} r={3.4} fill="#fbe9c4" />
      ))}
    </g>
  );
}

export function HeroPanorama({ className }: { className?: string }) {
  const r = rng(7);

  // Fans on the outfield lawn (blankets + dots).
  const lawn: React.ReactNode[] = [];
  for (let i = 0; i < 70; i++) {
    const t = r();
    const x = 250 + t * 1100;
    // Berm follows a gentle arc
    const yBase = 600 - Math.sin(t * Math.PI) * 22;
    const y = yBase + r() * 26;
    if (r() > 0.55) {
      lawn.push(<rect key={`b${i}`} x={x - 9} y={y - 3} width={18} height={7} rx={1} fill={CROWD[Math.floor(r() * CROWD.length)]} opacity={0.85} transform={`rotate(${(r() - 0.5) * 16} ${x} ${y})`} />);
    }
    lawn.push(<circle key={`p${i}`} cx={x + (r() - 0.5) * 8} cy={y - 5} r={3.1} fill={CROWD[Math.floor(r() * CROWD.length)]} />);
  }

  // Foreground crowd rows.
  const crowd: React.ReactNode[] = [];
  for (let row = 0; row < 3; row++) {
    const y = 858 + row * 20;
    for (let i = 0; i < 64; i++) {
      const x = i * 26 + (row % 2) * 13 + r() * 6;
      const c = CROWD[Math.floor(r() * CROWD.length)];
      crowd.push(
        <g key={`c${row}-${i}`}>
          <path d={`M${x - 10} ${y + 24} Q ${x} ${y + 2} ${x + 10} ${y + 24} Z`} fill={c} />
          <circle cx={x} cy={y} r={7} fill={row === 0 ? "#b07a55" : "#8a5d40"} />
          {r() > 0.6 ? <path d={`M${x - 8} ${y - 2} a8 7 0 0 1 16 0 h3 v2 h-19 Z`} fill={CROWD[Math.floor(r() * CROWD.length)]} /> : null}
        </g>,
      );
    }
  }

  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      role="img"
      aria-labelledby="hero-title hero-desc"
    >
      <title id="hero-title">Illustrated panorama of a spring training ballpark in the Arizona desert</title>
      <desc id="hero-desc">
        An artistic, poster-style view from behind home plate across a sunlit ballpark. Fans sit on the outfield lawn, and a green scoreboard stands in center field. Palm trees and saguaros line the desert beyond, with layered mountains and a low sun on the horizon. Not to scale.
      </desc>
      <defs>
        <clipPath id="field-clip">
          <path d="M800 1010 L-140 560 Q 800 470 1740 560 Z" />
        </clipPath>
        <pattern id="mow-stripes" width="1600" height="56" patternUnits="userSpaceOnUse">
          <rect width="1600" height="28" fill="#6f9a57" />
          <rect y="28" width="1600" height="28" fill="#649050" />
        </pattern>
      </defs>

      {/* Sky in flat poster bands */}
      <rect width="1600" height="900" fill="#f7ddb5" />
      <rect y="250" width="1600" height="120" fill="#f5cf9d" />
      <rect y="330" width="1600" height="90" fill="#f3bf83" />
      <rect y="395" width="1600" height="80" fill="#f0ad6a" />
      <g>

      {/* Sun */}
      <circle cx="1120" cy="450" r="125" fill="#fbe3b0" className="sun-glow" opacity="0.7" />
      <circle cx="1120" cy="450" r="86" fill="#fdf0d2" />

      {/* Far mountains */}
      <path d="M0 430 L70 400 L130 410 L210 360 L260 372 L330 335 L390 350 L450 318 L520 345 L580 330 L650 362 L720 350 L800 380 L880 352 L960 372 L1030 340 L1090 356 L1160 330 L1230 352 L1310 322 L1380 348 L1450 330 L1530 360 L1600 342 V520 H0 Z" fill="#dba07c" />
      {/* Mesa / ridge, mid */}
      <path d="M0 470 L90 452 L150 420 L240 418 L270 436 L360 440 L420 404 L520 400 L548 420 L640 432 L700 446 L780 440 L860 452 L940 430 L1010 400 L1100 396 L1130 410 L1220 418 L1290 444 L1380 430 L1460 410 L1520 412 L1600 440 V540 H0 Z" fill="#b9694a" />
      {/* Near ridge */}
      <path d="M0 500 L120 486 L240 494 L380 478 L520 492 L700 484 L860 496 L1020 480 L1180 494 L1340 482 L1480 492 L1600 484 V560 H0 Z" fill="#8e4a36" />

      {/* Desert floor */}
      <rect y="520" width="1600" height="60" fill="#e6c48c" />

      {/* Palms and saguaros on the horizon */}
      <Saguaro x={95} y={560} s={1.1} />
      <Palm x={175} y={565} s={1.25} />
      <Palm x={228} y={568} s={1.05} />
      <Saguaro x={345} y={556} s={0.8} />
      <Palm x={1240} y={566} s={1.15} />
      <Palm x={1300} y={568} s={1.35} />
      <Saguaro x={1415} y={558} s={0.95} />
      <Palm x={1505} y={566} s={1.2} />

      {/* Berm / lawn */}
      <path d="M-20 640 Q 800 520 1620 640 V700 H-20 Z" fill="#9dba7e" />
      <path d="M-20 650 Q 800 548 1620 650" stroke="#86a76a" strokeWidth="3" fill="none" />
      <g>{lawn}</g>

      {/* Scoreboard: green board with a clock on top; no text or marks */}
      <g>
        <rect x="734" y="478" width="132" height="70" fill="#2f5a3d" stroke="#1d3a27" strokeWidth="3" />
        <g stroke="#3f7350" strokeWidth="2">
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={i} x1={748 + i * 21} y1="488" x2={748 + i * 21} y2="538" />
          ))}
          <line x1="742" y1="513" x2="858" y2="513" />
        </g>
        <rect x="788" y="458" width="24" height="20" fill="#2f5a3d" stroke="#1d3a27" strokeWidth="2" />
        <circle cx="800" cy="448" r="15" fill="#fbf4e4" stroke="#1d3a27" strokeWidth="3" />
        <path d="M800 448 V438 M800 448 L807 452" stroke="#22252b" strokeWidth="2" strokeLinecap="round" />
        <rect x="796" y="548" width="8" height="40" fill="#1d3a27" />
      </g>

      {/* Light towers */}
      <LightTower x={150} y={690} h={330} />
      <LightTower x={1450} y={690} h={330} flip />

      {/* Outfield wall */}
      <path d="M-20 676 Q 800 590 1620 676 L1620 694 Q 800 610 -20 694 Z" fill="#2f5a3d" />
      <path d="M-20 676 Q 800 590 1620 676" stroke="#f2b05e" strokeWidth="3" fill="none" />

      {/* Field */}
      <g clipPath="url(#field-clip)">
        <rect x="-200" y="560" width="2000" height="460" fill="url(#mow-stripes)" />
        {/* warning track */}
        <path d="M-140 690 Q 800 600 1740 690 L1740 706 Q 800 618 -140 706 Z" fill="#c98a5e" />
        {/* infield dirt */}
        <path d="M800 1010 L470 828 Q 800 660 1130 828 Z" fill="#c98a5e" />
        {/* infield grass */}
        <path d="M800 905 L640 828 L800 760 L960 828 Z" fill="#6f9a57" />
        {/* foul lines */}
        <path d="M800 905 L-140 560 M800 905 L1740 560" stroke="#fbf4e4" strokeWidth="4" />
        {/* mound */}
        <ellipse cx="800" cy="826" rx="28" ry="9" fill="#c98a5e" />
        <rect x="793" y="823" width="14" height="3" fill="#fbf4e4" />
        {/* bases */}
        <rect x="954" y="823" width="14" height="8" fill="#fbf4e4" transform="rotate(-8 961 827)" />
        <rect x="793" y="755" width="14" height="7" fill="#fbf4e4" />
        <rect x="632" y="823" width="14" height="8" fill="#fbf4e4" transform="rotate(8 639 827)" />
      </g>

      {/* Foreground crowd behind home plate */}
      <rect y="842" width="1600" height="60" fill="#1c3550" />
      <g>{crowd}</g>
      <rect y="840" width="1600" height="6" fill="#22252b" />
      </g>
    </svg>
  );
}
