// Night-city hero backdrop drawn in SVG, so it never depends on an external
// photo. Optional: drop a photo at /public/images/hero-city.jpg and it is
// laid over this drawing automatically (if the file is missing, the drawing
// simply stays visible).

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 1440;
const H = 640;

function buildSkyline(seed: number, minH: number, maxH: number, minW: number, maxW: number, withWindows: boolean) {
  const rand = rng(seed);
  const buildings: { x: number; w: number; h: number; antenna: boolean }[] = [];
  let x = -20;
  while (x < W + 20) {
    const w = minW + rand() * (maxW - minW);
    const h = minH + Math.pow(rand(), 1.6) * (maxH - minH);
    buildings.push({ x, w, h, antenna: rand() > 0.82 });
    x += w + rand() * 6;
  }
  const windows: { x: number; y: number; o: number }[] = [];
  if (withWindows) {
    for (const b of buildings) {
      const cols = Math.floor(b.w / 9);
      const rows = Math.floor(b.h / 12);
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          if (rand() > 0.72) {
            windows.push({ x: b.x + 4 + c * 9, y: H - b.h + 6 + r * 12, o: 0.25 + rand() * 0.6 });
          }
        }
      }
    }
  }
  return { buildings, windows };
}

function buildNetwork(seed: number) {
  const rand = rng(seed);
  const nodes = Array.from({ length: 26 }, () => ({
    x: 40 + rand() * (W - 80),
    y: 30 + rand() * 250,
  }));
  const links: [number, number][] = [];
  nodes.forEach((a, i) => {
    const near = nodes
      .map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) }))
      .filter((n) => n.j !== i && n.d < 230)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2);
    near.forEach((n) => {
      if (!links.some(([p, q]) => (p === i && q === n.j) || (p === n.j && q === i))) links.push([i, n.j]);
    });
  });
  return { nodes, links };
}

export function HeroBackdrop({ uid = 'hero' }: { uid?: string }) {
  const far = buildSkyline(11, 90, 250, 24, 52, false);
  const near = buildSkyline(29, 50, 190, 30, 70, true);
  const net = buildNetwork(7);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#030d14" />
            <stop offset="0.55" stopColor="#0a3347" />
            <stop offset="1" stopColor="#0f5a73" />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="0.5" cy="1" r="0.6">
            <stop offset="0" stopColor="#22b2e0" stopOpacity="0.55" />
            <stop offset="1" stopColor="#22b2e0" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-fog`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#22b2e0" stopOpacity="0" />
            <stop offset="1" stopColor="#22b2e0" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        <rect width={W} height={H} fill={`url(#${uid}-sky)`} />
        <ellipse cx={W / 2} cy={H} rx={W * 0.55} ry={300} fill={`url(#${uid}-glow)`} />

        {/* far skyline */}
        <g fill="#0d4358" opacity="0.7">
          {far.buildings.map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={H - b.h} width={b.w} height={b.h} />
              {b.antenna && <rect x={b.x + b.w / 2 - 1} y={H - b.h - 36} width="2" height="36" />}
            </g>
          ))}
        </g>
        <rect y={H - 260} width={W} height={260} fill={`url(#${uid}-fog)`} />

        {/* near skyline */}
        <g fill="#061a24">
          {near.buildings.map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={H - b.h} width={b.w} height={b.h} />
              {b.antenna && <rect x={b.x + b.w / 2 - 1} y={H - b.h - 44} width="2" height="44" />}
            </g>
          ))}
        </g>
        <g fill="#5fd4f5">
          {near.windows.map((w, i) => (
            <rect key={i} x={w.x} y={w.y} width="3" height="4" opacity={w.o} />
          ))}
        </g>

        {/* network overlay */}
        <g stroke="#7fdcf7" strokeOpacity="0.35" strokeWidth="1">
          {net.links.map(([a, b], i) => (
            <line key={i} x1={net.nodes[a].x} y1={net.nodes[a].y} x2={net.nodes[b].x} y2={net.nodes[b].y} />
          ))}
        </g>
        <g fill="#aeeafc">
          {net.nodes.map((n, i) => (
            <circle key={i} cx={n.x} cy={n.y} r={i % 5 === 0 ? 3.2 : 2} opacity={i % 5 === 0 ? 0.95 : 0.6} />
          ))}
        </g>
      </svg>

      {/* optional photo, layered on top of the drawing when present */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-lighten"
        style={{ backgroundImage: "url('/images/hero-city.jpg')" }}
      />

      {/* readability + blend into the page */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface-dark/70 via-transparent to-paper-50" />
    </div>
  );
}
