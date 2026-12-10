'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

/**
 * Hero background: a small night-time neighbourhood rendered with real CSS 3D.
 * A network tower stands in the middle; every house is linked to it, data
 * packets travel along the links, and the windows are lit while people are
 * online. In the light theme it becomes daytime and the windows go dark.
 *
 * No images and no libraries: it is plain DOM + CSS transforms, so it is cheap
 * to host and works offline. All numbers are generated from a fixed seed, so
 * the server and the browser always draw the same scene.
 */

const PLANE = 900;
const C = PLANE / 2;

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

type Win = { u: number; v: number; lit: boolean; cool: boolean; live: boolean; curt: boolean; delay: number; dur: number };
type Side = 's' | 'e' | 'n' | 'w';
type House = {
  id: number;
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  roof: 'gable' | 'flat';
  rise: number;
  cx: number;
  cy: number;
  antenna: boolean;
  pal: number;
  rpal: number;
  chimney: { x: number; y: number; z0: number; h: number; smoke: boolean } | null;
  doorLeft: number;
  walls: { side: Side; wins: Win[] }[];
};

const WIN_W = 9;
const WIN_H = 11;

function makeWindows(r: () => number, length: number, height: number): Win[] {
  const cols = Math.max(1, Math.min(4, Math.floor((length - 14) / 22)));
  const rows = Math.max(1, Math.min(3, Math.floor((height - 12) / 24)));
  const out: Win[] = [];
  for (let c = 0; c < cols; c++) {
    for (let k = 0; k < rows; k++) {
      const lit = r() < 0.74;
      out.push({
        u: Math.round((length / cols) * (c + 0.5) - WIN_W / 2),
        v: Math.round((height / rows) * (k + 0.5) - WIN_H / 2 + 2),
        lit,
        cool: lit && r() < 0.3,
        live: lit && r() < 0.28, // only some windows animate: keeps it light on phones
        curt: r() < 0.45,
        delay: Math.round(r() * 300) / 10,
        dur: 14 + Math.round(r() * 220) / 10,
      });
    }
  }
  return out;
}

function buildScene() {
  const r = rng(2024);
  const houses: House[] = [];
  let id = 0;
  for (let gx = -2; gx <= 2; gx++) {
    for (let gy = -2; gy <= 2; gy++) {
      if (gx === 0 && gy === 0) continue;
      if (Math.hypot(gx * 180, gy * 180) > 410) continue;
      if (r() < 0.12) continue;
      const w = 56 + Math.round(r() * 32);
      const d = 50 + Math.round(r() * 22);
      const h = 36 + Math.round(r() * 38);
      const x = Math.round(C + gx * 180 + (r() - 0.5) * 26 - w / 2);
      const y = Math.round(C + gy * 180 + (r() - 0.5) * 26 - d / 2);
      const roof = r() > 0.35 ? 'gable' : 'flat';
      houses.push({
        id: id++,
        x,
        y,
        w,
        d,
        h,
        roof,
        rise: roof === 'gable' ? Math.round(d * 0.32) : 0,
        cx: x + w / 2,
        cy: y + d / 2,
        antenna: r() > 0.35,
        pal: Math.floor(r() * 4),
        rpal: Math.floor(r() * 4),
        doorLeft: Math.round(w * (0.28 + r() * 0.44)),
        chimney: null,
        walls: (['s', 'e', 'n', 'w'] as Side[]).map((side) => ({
          side,
          wins: makeWindows(r, side === 's' || side === 'n' ? w : d, h),
        })),
      });
    }
  }

  // Link every house to the tower with a short tree of roads (Prim).
  const nodes = [{ x: C, y: C }, ...houses.map((h) => ({ x: h.cx, y: h.cy }))];
  const inTree = new Set<number>([0]);
  const links: { from: number; to: number }[] = [];
  while (inTree.size < nodes.length) {
    let best = { d: Infinity, from: 0, to: 0 };
    inTree.forEach((a) => {
      nodes.forEach((n, b) => {
        if (inTree.has(b)) return;
        const dist = Math.hypot(nodes[a].x - n.x, nodes[a].y - n.y);
        if (dist < best.d) best = { d: dist, from: a, to: b };
      });
    });
    inTree.add(best.to);
    links.push({ from: best.from, to: best.to });
  }
  const roads = links.map((l, i) => ({
    d: `M${Math.round(nodes[l.from].x)} ${Math.round(nodes[l.from].y)} L${Math.round(nodes[l.to].x)} ${Math.round(nodes[l.to].y)}`,
    back: `M${Math.round(nodes[l.to].x)} ${Math.round(nodes[l.to].y)} L${Math.round(nodes[l.from].x)} ${Math.round(nodes[l.from].y)}`,
    dur: 3.2 + ((i * 37) % 30) / 10,
    delay: ((i * 53) % 40) / 10,
  }));

  // Chimneys (about two in three houses), placed so they poke through the roof.
  houses.forEach((hs) => {
    if (r() < 0.34) return;
    const cx = Math.round(hs.w * (0.15 + r() * 0.6));
    if (hs.roof === 'gable') {
      const cy = Math.round(hs.d * (0.2 + r() * 0.12));
      const z0 = hs.h + hs.rise * (cy / (hs.d / 2)) - 3;
      hs.chimney = { x: cx, y: cy, z0, h: hs.h + hs.rise + 15 - z0, smoke: r() < 0.55 };
    } else {
      hs.chimney = { x: cx, y: Math.round(hs.d * 0.3), z0: hs.h, h: 15, smoke: r() < 0.55 };
    }
  });

  // Trees: a couple beside each house, plus a few in the open.
  const clear = (x: number, y: number, pad: number) =>
    houses.every((hs) => x < hs.x - pad || x > hs.x + hs.w + pad || y < hs.y - pad || y > hs.y + hs.d + pad) &&
    Math.hypot(x - C, y - C) > 80 &&
    Math.hypot(x - C, y - C) < 420;
  const trees: { x: number; y: number; kind: 'pine' | 'round'; s: number }[] = [];
  for (let n = 0; n < 150 && trees.length < 34; n++) {
    const x = Math.round(40 + r() * (PLANE - 80));
    const y = Math.round(40 + r() * (PLANE - 80));
    if (!clear(x, y, 20)) continue;
    if (trees.some((t) => Math.hypot(t.x - x, t.y - y) < 36)) continue;
    trees.push({ x, y, kind: r() < 0.5 ? 'pine' : 'round', s: 0.8 + r() * 0.55 });
  }

  // Street lamps along the roads.
  const lamps = roads
    .map((rd, i) => ({ rd, i }))
    .filter(({ i }) => i % 2 === 1)
    .map(({ i }) => {
      const l = links[i];
      const t = 0.42;
      const px = nodes[l.from].x + (nodes[l.to].x - nodes[l.from].x) * t;
      const py = nodes[l.from].y + (nodes[l.to].y - nodes[l.from].y) * t;
      return { x: Math.round(px + 7), y: Math.round(py - 7) };
    })
    .filter((lp) => houses.every((hs) => lp.x < hs.x - 6 || lp.x > hs.x + hs.w + 6 || lp.y < hs.y - 6 || lp.y > hs.y + hs.d + 6))
    .slice(0, 9);

  return { houses, roads, trees, lamps };
}

const SCENE = buildScene();

function px(n: number) {
  return `${Math.round(n * 100) / 100}px`;
}

function wallStyle(side: Side, w: number, d: number, h: number): CSSProperties {
  switch (side) {
    case 's':
      return { left: 0, top: px(d - h), width: px(w), height: px(h), transformOrigin: '0 100%', transform: 'rotateX(-90deg)' };
    case 'n':
      return { left: 0, top: 0, width: px(w), height: px(h), transformOrigin: '0 0', transform: 'rotateX(90deg)' };
    case 'w':
      return { left: 0, top: 0, width: px(h), height: px(d), transformOrigin: '0 0', transform: 'rotateY(-90deg)' };
    default:
      return { left: px(w - h), top: 0, width: px(h), height: px(d), transformOrigin: '100% 0', transform: 'rotateY(90deg)' };
  }
}

// Window position inside its wall element (see the derivation in the notes above each wall).
function winStyle(side: Side, win: Win, h: number): CSSProperties {
  const base: CSSProperties = { width: WIN_W, height: WIN_H };
  if (side === 's') return { ...base, left: win.u, top: h - win.v - WIN_H };
  if (side === 'n') return { ...base, left: win.u, top: win.v };
  if (side === 'w') return { ...base, left: win.v, top: win.u };
  return { ...base, left: h - win.v - WIN_W, top: win.u };
}

function Windows({ side, wins, h }: { side: Side; wins: Win[]; h: number }) {
  return (
    <>
      {wins.map((win, i) => (
        <span
          key={i}
          className={`win${win.lit ? ' on' : ''}${win.cool ? ' cool' : ''}${win.live ? ' live' : ''}${win.curt ? ' curt' : ''}`}
          style={{ ...winStyle(side, win, h), ['--delay' as string]: `${win.delay}s`, ['--dur' as string]: `${win.dur}s` }}
        />
      ))}
    </>
  );
}

function Block({ x, y, w, d, z0, h, cls }: { x: number; y: number; w: number; d: number; z0: number; h: number; cls: string }) {
  return (
    <span className={`blk ${cls}`} style={{ left: px(x), top: px(y), width: px(w), height: px(d), transform: `translateZ(${px(z0)})` }}>
      {(['s', 'e', 'n', 'w'] as Side[]).map((side) => (
        <span key={side} className={`face blk-${side}`} style={wallStyle(side, w, d, h)} />
      ))}
      <span className="face blk-top" style={{ left: 0, top: 0, width: px(w), height: px(d), transform: `translateZ(${px(h)})` }} />
    </span>
  );
}

const EAVE = 4;

function HouseModel({ house }: { house: House }) {
  const { x, y, w, d, h, roof, rise, chimney } = house;
  const top = roof === 'gable' ? h + rise : h;
  const tanA = rise / (d / 2);
  const alpha = (Math.atan2(rise, d / 2) * 180) / Math.PI;
  // slope length including the eave overhang
  const slope = (d / 2 + EAVE) / Math.cos((alpha * Math.PI) / 180) || d / 2;

  return (
    <div className={`house pal-${house.pal} rpal-${house.rpal}`} style={{ left: px(x), top: px(y), width: px(w), height: px(d) }}>
      <span className="lawn" style={{ left: -16, top: -14, width: px(w + 32), height: px(d + 34) }} />
      <span className="walk" style={{ left: px(house.doorLeft - 3), top: px(d), width: 8, height: 22 }} />
      <span className="house-shadow" style={{ width: px(w + 12), height: px(d + 12), left: 8, top: 10 }} />
      <span className="spill spill-s" style={{ left: px(w / 2 - 44), top: px(d - 2), width: 88, height: 46 }} />
      <span className="spill spill-e" style={{ left: px(w - 4), top: px(d / 2 - 36), width: 44, height: 72 }} />

      {house.walls.map((wall) => (
        <span key={wall.side} className={`face wall wall-${wall.side}`} style={wallStyle(wall.side, w, d, h)}>
          <Windows side={wall.side} wins={wall.wins} h={h} />
          {wall.side === 's' && (
            <span className="door" style={{ left: px(house.doorLeft), top: px(h - 18) }}>
              <i className="porch" />
            </span>
          )}
        </span>
      ))}

      {roof === 'gable' ? (
        <>
          <span className="face roof roof-n" style={{ left: px(-EAVE), top: px(-EAVE), width: px(w + EAVE * 2), height: px(slope), transformOrigin: '0 0', transform: `translateZ(${px(h - EAVE * tanA)}) rotateX(${alpha}deg)` }} />
          <span className="face roof roof-s" style={{ left: px(-EAVE), top: px(d / 2), width: px(w + EAVE * 2), height: px(slope), transformOrigin: '0 0', transform: `translateZ(${px(h + rise)}) rotateX(${-alpha}deg)` }} />
          <span className="face gable gable-w" style={{ left: 0, top: 0, width: px(rise), height: px(d), transformOrigin: '0 0', transform: `translateZ(${px(h)}) rotateY(-90deg)`, clipPath: 'polygon(0 0, 0 100%, 100% 50%)' }} />
          <span className="face gable gable-e" style={{ left: px(w - rise), top: 0, width: px(rise), height: px(d), transformOrigin: '100% 0', transform: `translateZ(${px(h)}) rotateY(90deg)`, clipPath: 'polygon(100% 0, 100% 100%, 0 50%)' }} />
        </>
      ) : (
        <>
          <span className="face roof roof-flat" style={{ left: -2, top: -2, width: px(w + 4), height: px(d + 4), transform: `translateZ(${px(h + 1)})` }} />
          <Block x={w * 0.55} y={d * 0.5} w={14} d={12} z0={h} h={7} cls="hvac" />
        </>
      )}

      {chimney && (
        <>
          <Block x={chimney.x} y={chimney.y} w={9} d={9} z0={chimney.z0} h={chimney.h} cls="chimney" />
          {chimney.smoke &&
            [0, 1, 2].map((k) => (
              <span
                key={k}
                className="puff"
                style={{
                  left: px(chimney.x - 3),
                  top: px(chimney.y + 4.5),
                  ['--z0' as string]: px(chimney.z0 + chimney.h),
                  ['--delay' as string]: `${k * 1.9 + (house.id % 5) * 0.4}s`,
                }}
              />
            ))}
        </>
      )}

      {house.antenna && (
        <>
          <span className="pole" style={{ left: px(w * 0.3 - 1), top: px(d / 2), width: 2, height: 20, transformOrigin: '0 0', transform: `translateZ(${px(top)}) rotateX(90deg)` }} />
          <span className="pole" style={{ left: px(w * 0.3), top: px(d / 2 - 1), width: 20, height: 2, transformOrigin: '0 0', transform: `translateZ(${px(top)}) rotateY(-90deg)` }} />
          <span className="tip" style={{ left: px(w * 0.3 - 5), top: px(d / 2 - 5), transform: `translateZ(${px(top + 20)})`, ['--delay' as string]: `${(house.id % 7) * 0.45}s` }} />
        </>
      )}
    </div>
  );
}

function Tree({ t }: { t: { x: number; y: number; kind: 'pine' | 'round'; s: number } }) {
  const H = Math.round((t.kind === 'pine' ? 46 : 38) * t.s);
  const Wd = Math.round((t.kind === 'pine' ? 26 : 32) * t.s);
  const plane: CSSProperties = { left: px(-Wd / 2), top: px(-H), width: px(Wd), height: px(H), transformOrigin: '0 100%', transform: 'rotateX(-90deg)' };
  const trunk = Math.round(8 * t.s);
  return (
    <div className="tree" style={{ left: px(t.x), top: px(t.y) }}>
      <span className="tree-shadow" style={{ width: px(Wd + 8), height: px(Wd * 0.7), left: px(-Wd / 2 + 6), top: px(-3) }} />
      <span className={`face crown crown-${t.kind}`} style={{ ...plane, top: px(-H), height: px(H) }} />
      <div style={{ position: 'absolute', transformStyle: 'preserve-3d', transform: 'rotateZ(90deg)' }}>
        <span className={`face crown crown-${t.kind}`} style={plane} />
      </div>
      <Block x={-1.5} y={-1.5} w={3} d={3} z0={0} h={trunk} cls="trunk" />
    </div>
  );
}

function Lamp({ l }: { l: { x: number; y: number } }) {
  return (
    <div className="lamp" style={{ left: px(l.x), top: px(l.y) }}>
      <span className="lamp-pool" />
      <Block x={-1} y={-1} w={2} d={2} z0={0} h={34} cls="lamp-pole" />
      <span className="lamp-head" style={{ left: -9, top: 0, width: 18, height: 18, transformOrigin: '0 0', transform: 'translateZ(25px) rotateX(90deg)' }} />
      <span className="lamp-head" style={{ left: 0, top: -9, width: 18, height: 18, transformOrigin: '0 0', transform: 'translateZ(25px) rotateY(-90deg)' }} />
    </div>
  );
}

const TOWER = { x: C - 13, y: C - 13, w: 26, d: 26, h: 230 };

export function HeroScene() {
  const camRef = useRef<HTMLDivElement>(null);

  // Gentle parallax with the mouse. Skipped on touch screens and for people
  // who asked for less motion.
  useEffect(() => {
    const cam = camRef.current;
    if (!cam) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || calm) return;

    function onMove(e: PointerEvent) {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      cam!.style.transform = `rotateX(${(ny * -2).toFixed(2)}deg) rotateY(${(nx * 3).toFixed(2)}deg)`;
    }
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div className="scene" aria-hidden="true">
      <div className="sky sky-night" />
      <div className="sky sky-day" />
      <div className="stars" />
      <div className="stars stars-2" />
      <div className="orb orb-moon" />
      <div className="orb orb-sun" />
      <div className="cloud cloud-1" />
      <div className="cloud cloud-2" />
      <div className="cloud cloud-3" />

      <div className="cam" ref={camRef}>
        <div className="world">
          <div className="plane">
            <div className="ground" />

            <svg className="roads" viewBox={`0 0 ${PLANE} ${PLANE}`} width={PLANE} height={PLANE}>
              {SCENE.roads.map((rd, i) => (
                <path key={i} d={rd.d} className="road" />
              ))}
              {SCENE.roads.map((rd, i) => (
                <g key={i}>
                  <circle r="6" className="pkt-halo">
                    <animateMotion dur={`${rd.dur}s`} begin={`${rd.delay}s`} repeatCount="indefinite" path={rd.d} />
                  </circle>
                  <circle r="2.6" className="pkt">
                    <animateMotion dur={`${rd.dur}s`} begin={`${rd.delay}s`} repeatCount="indefinite" path={rd.d} />
                  </circle>
                  {i % 2 === 0 && (
                    <circle r="2.2" className="pkt pkt-back">
                      <animateMotion dur={`${rd.dur + 1.3}s`} begin={`${rd.delay + 1.1}s`} repeatCount="indefinite" path={rd.back} />
                    </circle>
                  )}
                </g>
              ))}
            </svg>

            <span className="ring" style={{ ['--delay' as string]: '0s' }} />
            <span className="ring" style={{ ['--delay' as string]: '1.7s' }} />
            <span className="ring" style={{ ['--delay' as string]: '3.4s' }} />

            {SCENE.trees.map((t, i) => (
              <Tree key={i} t={t} />
            ))}
            {SCENE.lamps.map((l, i) => (
              <Lamp key={i} l={l} />
            ))}
            {SCENE.houses.map((house) => (
              <HouseModel key={house.id} house={house} />
            ))}

            <div className="house tower" style={{ left: px(TOWER.x), top: px(TOWER.y), width: px(TOWER.w), height: px(TOWER.d) }}>
              <span className="house-shadow" style={{ width: 38, height: 38, left: 12, top: 14 }} />
              {(['s', 'e', 'n', 'w'] as Side[]).map((side) => (
                <span key={side} className={`face wall wall-${side} tower-wall`} style={wallStyle(side, TOWER.w, TOWER.d, TOWER.h)} />
              ))}
              <span className="face roof roof-flat tower-cap" style={{ left: 0, top: 0, width: px(TOWER.w), height: px(TOWER.d), transform: `translateZ(${px(TOWER.h)})` }} />
              <span className="beacon" style={{ left: -7, top: 13, width: 40, height: 40, transformOrigin: '0 0', transform: `translateZ(${px(TOWER.h - 6)}) rotateX(90deg)` }} />
              <span className="beacon" style={{ left: 13, top: -7, width: 40, height: 40, transformOrigin: '0 0', transform: `translateZ(${px(TOWER.h - 6)}) rotateY(-90deg)` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="scene-fog" />
    </div>
  );
}
