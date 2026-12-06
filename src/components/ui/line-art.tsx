/**
 * Gold line drawing inspired by Ana's LinkedIn banner: a classical courthouse
 * whose colonnade gives way to a corporate skyline under a rising chart.
 * Each stroke draws itself once on load (see .line-art in globals.css);
 * --d is the delay in ms.
 */

const GROUND = 228;
const COLUMNS = [360, 404, 448, 492, 536, 580];
const BUILDINGS: { x: number; w: number; top: number }[] = [
  { x: 690, w: 58, top: 132 },
  { x: 758, w: 44, top: 162 },
  { x: 812, w: 56, top: 72 },
  { x: 878, w: 40, top: 112 },
  { x: 928, w: 60, top: 142 },
  { x: 998, w: 50, top: 88 },
  { x: 1058, w: 46, top: 152 },
  { x: 1114, w: 70, top: 106 },
];
const CHART: [number, number][] = [
  [650, 152],
  [720, 128],
  [790, 140],
  [860, 96],
  [930, 108],
  [1000, 64],
  [1070, 80],
  [1150, 28],
];

type StrokeProps = { d: string; delay: number; faint?: boolean };

function Stroke({ d, delay, faint = false }: StrokeProps) {
  return (
    <path
      d={d}
      pathLength={1}
      className="draw"
      style={{ ["--d" as string]: delay }}
      opacity={faint ? 0.35 : 1}
    />
  );
}

function windows(x: number, w: number, top: number) {
  const rows: string[] = [];
  for (let y = top + 12; y < GROUND - 8; y += 12) rows.push(`M${x + 7} ${y} H${x + w - 7}`);
  return rows.join(" ");
}

export function LineArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 240"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
      className={`line-art ${className}`}
      fill="none"
      stroke="var(--color-oro)"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id="ground-fade" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--color-oro)" stopOpacity="0" />
          <stop offset="0.3" stopColor="var(--color-oro)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--color-oro)" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      <g>
        {/* Faint chart grid behind the skyline */}
        {[700, 760, 820, 880, 940, 1000, 1060, 1120, 1180].map((x) => (
          <Stroke key={`v${x}`} d={`M${x} 16 V${GROUND}`} delay={0} faint />
        ))}
        {[64, 124, 184].map((y) => (
          <Stroke key={`h${y}`} d={`M660 ${y} H1196`} delay={0} faint />
        ))}

        <path
          d={`M0 ${GROUND} H1200`}
          stroke="url(#ground-fade)"
          pathLength={1}
          className="draw"
          style={{ ["--d" as string]: 0 }}
        />

        {/* Courthouse: steps, columns, entablature, pediment */}
        <Stroke d={`M300 ${GROUND} V220 H640 V${GROUND}`} delay={150} />
        <Stroke d="M315 220 V212 H625 V220" delay={250} />
        <Stroke d="M330 212 V204 H610 V212" delay={350} />
        {COLUMNS.map((c, i) => (
          <g key={c}>
            <Stroke d={`M${c - 11} 204 V199 H${c + 11} V204`} delay={450 + i * 90} />
            <Stroke d={`M${c - 8} 199 V101 M${c + 8} 199 V101`} delay={500 + i * 90} />
            <Stroke d={`M${c} 194 V106`} delay={560 + i * 90} faint />
            <Stroke d={`M${c - 13} 101 H${c + 13} V94 H${c - 13} Z`} delay={620 + i * 90} />
          </g>
        ))}
        <Stroke d="M326 94 V74 H614 V94" delay={1050} />
        <Stroke d="M326 84 H614" delay={1120} faint />
        <Stroke d="M318 74 L470 30 L622 74 Z" delay={1180} />
        <Stroke d="M352 70 L470 38 L588 70" delay={1260} faint />

        {/* Skyline */}
        {BUILDINGS.map(({ x, w, top }, i) => (
          <g key={x}>
            <Stroke d={`M${x} ${GROUND} V${top} H${x + w} V${GROUND}`} delay={1250 + i * 70} />
            <Stroke d={windows(x, w, top)} delay={1500 + i * 70} faint />
          </g>
        ))}
        <Stroke d="M812 72 L840 40 L868 72" delay={1450} />

        {/* Rising chart */}
        <path
          d={`M${CHART.map(([x, y]) => `${x} ${y}`).join(" L")}`}
          pathLength={1}
          className="draw"
          style={{ ["--d" as string]: 1750 }}
        />
      </g>
      {CHART.map(([x, y], i) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r={3}
          fill="var(--color-oro)"
          stroke="none"
          className="dot"
          style={{ ["--d" as string]: 1850 + i * 110 }}
        />
      ))}
    </svg>
  );
}
