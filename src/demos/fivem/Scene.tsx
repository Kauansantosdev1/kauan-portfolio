import { memo } from "react";
import type { Aim, Graphics } from "./data";

/** Rua desenhada em perspectiva: cada opção gráfica muda alguma coisa visível nela. Unidades em metros. */
const F = 900;
const px = (x: number, z: number) => 800 + (x * F) / z;
const py = (y: number, z: number) => 420 + ((2.6 - y) * F) / z;
const poly = (...points: [number, number, number][]) => points.map(([x, y, z]) => `${px(x, z).toFixed(1)},${py(y, z).toFixed(1)}`).join(" ");

type Building = { side: number; from: number; to: number; height: number; wall: string; shade: string };

const WALLS = [
  ["#D9B48C", "#B98E66"],
  ["#C8CDCB", "#9BA3A2"],
  ["#B9705A", "#8F5140"],
  ["#E4DCC9", "#BDB19A"],
  ["#8DA3AE", "#6A808C"],
];

const buildings: Building[] = [-1, 1].flatMap((side) =>
  Array.from({ length: 11 }, (_, i) => {
    const from = 13 + i * 24 + (side > 0 ? 7 : 0);
    const [wall, shade] = WALLS[(i * 2 + (side > 0 ? 3 : 0)) % WALLS.length];
    return { side, from, to: from + 20, height: 9 + ((i * 7 + (side > 0 ? 5 : 0)) % 17) + i * 1.4, wall, shade };
  }),
).sort((a, b) => b.from - a.from);

const palms = [-1, 1].flatMap((side) => Array.from({ length: 9 }, (_, i) => ({ side, z: 17 + i * 19 + (side > 0 ? 8 : 0) }))).sort((a, b) => b.z - a.z);

const cars = [
  { x: -2.1, z: 21, color: "#B3261E", need: 0 },
  { x: 2.1, z: 33, color: "#2F4B7C", need: 0 },
  { x: 5.3, z: 22, color: "#E9ECEC", need: 0.5 },
  { x: -5.3, z: 40, color: "#3B3F42", need: 0.5 },
  { x: 2.1, z: 58, color: "#D8A21B", need: 0.5 },
  { x: -2.1, z: 54, color: "#4F7A5B", need: 1 },
  { x: -5.3, z: 27, color: "#7E8A90", need: 1 },
  { x: 5.3, z: 44, color: "#6B2E52", need: 1 },
].sort((a, b) => b.z - a.z);

const people = [
  { x: 11.2, z: 24, color: "#2F4B7C", need: 0 },
  { x: -11, z: 31, color: "#B3261E", need: 0.5 },
  { x: 12, z: 36, color: "#4F7A5B", need: 0.5 },
  { x: -12, z: 22, color: "#26282B", need: 1 },
  { x: 11.4, z: 29, color: "#D8A21B", need: 1 },
  { x: -11.4, z: 42, color: "#6B2E52", need: 1 },
].sort((a, b) => b.z - a.z);

function Scene({ graphics }: { graphics: Graphics }) {
  const { texture, shadow, grass, reflection, lod, density } = graphics;
  const reach = 95 + lod * 190;
  const dark = [0, 0.2, 0.3, 0.38][shadow];
  const soft = shadow === 1 ? 5 : shadow === 2 ? 2 : 0;

  const block = (item: Building) => <Block key={`${item.side}${item.from}`} item={item} texture={texture} reflection={reflection} />;

  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5E93B8" />
          <stop offset=".55" stopColor="#B9D0D6" />
          <stop offset="1" stopColor="#F3DDB8" />
        </linearGradient>
        <linearGradient id="nevoa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3DDB8" stopOpacity="0" />
          <stop offset=".5" stopColor="#F3DDB8" stopOpacity=".75" />
          <stop offset="1" stopColor="#F3DDB8" stopOpacity="0" />
        </linearGradient>
        <filter id="macio">
          <feGaussianBlur stdDeviation={soft} />
        </filter>
      </defs>

      <rect width="1600" height="430" fill="url(#ceu)" />
      <path d="M0 420V352l120-34 150 26 170-62 140 50 130-30 160 38 150-58 190 56 160-34 230 48v68z" fill="#8FA6A6" />
      <rect y="419" width="1600" height="481" fill="#A9ADA9" />

      {/* Calçada, canteiro, meio-fio e pista */}
      {[-1, 1].map((side) => (
        <g key={side}>
          <polygon points={poly([side * 9.6, 0, 5], [side * 14, 0, 5], [side * 14, 0, 400], [side * 9.6, 0, 400])} fill="#C3C4BE" />
          <polygon points={poly([side * 7.2, 0, 4], [side * 9.6, 0, 4], [side * 9.6, 0, 400], [side * 7.2, 0, 400])} fill="#7C9152" />
          {texture > 0
            ? Array.from({ length: texture * 14 }, (_, i) => {
                const z = 7 + i * (texture === 2 ? 2.4 : 5);
                return <line key={i} x1={px(side * 9.6, z)} x2={px(side * 14, z)} y1={py(0, z)} y2={py(0, z)} stroke="#9B9D97" strokeWidth={14 / z + 0.4} />;
              })
            : null}
        </g>
      ))}
      <polygon points={poly([-7.4, 0, 4], [7.4, 0, 4], [7.4, 0, 400], [-7.4, 0, 400])} fill="#D2D2CC" />
      <polygon points={poly([-7, 0, 4], [7, 0, 4], [7, 0, 400], [-7, 0, 400])} fill="#5A5E61" />
      {texture > 0
        ? Array.from({ length: texture * 60 }, (_, i) => {
            const z = 5.6 + ((i * 7.3) % 34);
            const x = ((i * 3.77) % 13.4) - 6.7;
            return <ellipse key={i} cx={px(x, z)} cy={py(0, z)} rx={(26 + (i % 5) * 16) / z} ry={8 / z} fill={i % 2 ? "#4C5053" : "#6B6F72"} />;
          })
        : null}
      {texture === 2 ? <path d={`M${px(-3.4, 6)} ${py(0, 6)}L${px(-3, 8)} ${py(0, 8)} ${px(-3.7, 10)} ${py(0, 10)} ${px(-3.1, 15)} ${py(0, 15)}`} fill="none" stroke="#3B3E41" strokeWidth="3" /> : null}
      <g fill="#F7B500">
        <polygon points={poly([-0.22, 0, 4], [-0.08, 0, 4], [-0.08, 0, 300], [-0.22, 0, 300])} />
        <polygon points={poly([0.08, 0, 4], [0.22, 0, 4], [0.22, 0, 300], [0.08, 0, 300])} />
      </g>
      {[-3.7, 3.7].flatMap((x) =>
        Array.from({ length: 16 }, (_, i) => {
          const z = 5 + i * 9;
          return <polygon key={`${x}${i}`} points={poly([x - 0.07, 0, z], [x + 0.07, 0, z], [x + 0.07, 0, z + 4], [x - 0.07, 0, z + 4])} fill="#E9EAE6" />;
        }),
      )}

      {/* Prédios: os mais longes só entram com a distância maior */}
      {buildings.filter((item) => item.from < reach && item.from > 60).map(block)}
      <rect y="300" width="1600" height="190" fill="url(#nevoa)" opacity={0.95 - lod * 0.45} />
      {buildings.filter((item) => item.from <= 60).map(block)}

      {/* Sombras projetadas no chão */}
      {shadow > 0 ? (
        <g fill="#15181B" opacity={dark} filter={soft ? "url(#macio)" : undefined}>
          {buildings
            .filter((item) => item.side < 0 && item.from < reach)
            .map((item) => (
              <polygon key={item.from} points={poly([-14, 0, item.from], [-14 + item.height * 0.62, 0, item.from + 3], [-14 + item.height * 0.62, 0, item.to + 3], [-14, 0, item.to])} />
            ))}
          {palms
            .filter((palm) => palm.z < reach && palm.side > 0)
            .map((palm) => (
              <g key={palm.z}>
                <polygon points={poly([palm.side * 8.4, 0, palm.z], [palm.side * 8.4 + 5, 0, palm.z + 1.2], [palm.side * 8.4 + 5, 0, palm.z + 1.6], [palm.side * 8.4, 0, palm.z + 0.4])} />
                {shadow > 1 ? <ellipse cx={px(palm.side * 8.4 + 5.4, palm.z + 1.5)} cy={py(0, palm.z + 1.5)} rx={1500 / palm.z} ry={(shadow === 3 ? 260 : 330) / palm.z} /> : null}
              </g>
            ))}
        </g>
      ) : null}

      {/* Grama no canteiro */}
      {[-1, 1].map((side) => (
        <path
          key={side}
          d={Array.from({ length: [0, 90, 220, 420][grass] }, (_, i) => {
            const z = 7.5 + ((i * 1.93) % 42);
            const x = side * (7.4 + ((i * 0.617) % 2.1));
            const tall = 0.24 + ((i * 13) % 10) / 34;
            return `M${px(x, z).toFixed(1)} ${py(0, z).toFixed(1)}L${px(x + 0.06 * ((i % 3) - 1), z).toFixed(1)} ${py(tall, z).toFixed(1)}`;
          }).join("")}
          stroke={side < 0 ? "#5C7338" : "#66803D"}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      ))}

      {palms
        .filter((palm) => palm.z < reach)
        .map((palm) => (
          <Palm key={`${palm.side}${palm.z}`} {...palm} />
        ))}

      {people
        .filter((person) => person.need <= density)
        .map((person) => {
          const s = F / person.z;
          return (
            <g key={person.color} transform={`translate(${px(person.x, person.z)} ${py(0, person.z)}) scale(${s})`}>
              {shadow > 0 ? <ellipse cx=".3" rx=".6" ry=".1" fill="#15181B" opacity={dark} /> : null}
              <path d="M-.16 0V-.85h.13V0zM.03 0V-.85h.13V0z" fill="#2B2E31" />
              <rect x="-.24" y="-1.45" width=".48" height=".68" rx=".12" fill={person.color} />
              <circle cy="-1.6" r=".14" fill="#8A5A3C" />
            </g>
          );
        })}

      {cars
        .filter((car) => car.need <= density)
        .map((car) => (
          <Car key={car.color} {...car} reflection={reflection} shadow={dark} />
        ))}
    </svg>
  );
}

function Block({ item, texture, reflection }: { item: Building; texture: number; reflection: number }) {
  const { side, from, to, height, wall, shade } = item;
  const x = side * 14;
  const floors = Math.floor((height - 4) / 3.2);
  const columns = 5;
  const step = (to - from) / columns;
  return (
    <g>
      <polygon points={poly([x, 0, from], [side * 60, 0, from], [side * 60, height, from], [x, height, from])} fill={shade} />
      <polygon points={poly([x, 0, from], [x, 0, to], [x, height, to], [x, height, from])} fill={wall} />
      {texture > 0 ? <polygon points={poly([x, 3.2, from], [x, 3.2, to], [x, 3.5, to], [x, 3.5, from])} fill={shade} /> : null}
      <polygon points={poly([x, 0, from + 1], [x, 0, to - 1], [x, 2.7, to - 1], [x, 2.7, from + 1])} fill="#3A4247" />
      {Array.from({ length: floors * columns }, (_, i) => {
        const z = from + (i % columns) * step + step * 0.25;
        const y = 4.4 + Math.floor(i / columns) * 3.2;
        const lit = reflection > 0 && (i * 5 + from) % (6 - reflection) < 1;
        return (
          <g key={i}>
            <polygon points={poly([x, y, z], [x, y, z + step * 0.5], [x, y + 1.7, z + step * 0.5], [x, y + 1.7, z])} fill={lit ? "#F6E2BC" : "#4E6470"} />
            {texture === 2 ? <polygon points={poly([x, y - 0.2, z - 0.2], [x, y - 0.2, z + step * 0.55], [x, y, z + step * 0.55], [x, y, z - 0.2])} fill={shade} /> : null}
          </g>
        );
      })}
    </g>
  );
}

function Palm({ side, z }: { side: number; z: number }) {
  return (
    <g transform={`translate(${px(side * 8.4, z)} ${py(0, z)}) scale(${F / z})`}>
      <path d="M-.16 0C-.1-3 .12-5 .1-8h.24C.38-5 .16-3 .18 0z" fill="#7B6147" />
      <g fill="none" strokeLinecap="round" strokeWidth=".3">
        <path stroke="#3F5A35" d="M.2-8C-.8-9.2-2-9-2.7-7.6M.2-8C1.2-9.2 2.4-9 3.1-7.6M.2-8C-.6-8.4-1.7-7.9-1.9-6.5M.2-8c.8-.4 1.9.1 2.1 1.5" />
        <path stroke="#54734A" d="M.2-8C-.4-9.6-1.4-10-2.3-9.5M.2-8C.8-9.6 1.8-10 2.7-9.5M.2-8c0-1 .1-1.7.2-2.4" />
      </g>
    </g>
  );
}

function Car({ x, z, color, reflection, shadow }: { x: number; z: number; color: string; reflection: number; shadow: number }) {
  const incoming = x < 0;
  return (
    <g transform={`translate(${px(x, z)} ${py(0, z)}) scale(${F / z})`}>
      <ellipse cx=".15" cy="-.03" rx="1.2" ry=".16" fill="#15181B" opacity={Math.max(shadow * 1.8, 0.18)} />
      <path d="M-.86-.02h.3v-.4h-.3zM.56-.02h.3v-.4h-.3z" fill="#17191B" />
      <path d="M-.62-1.42Q0-1.5.62-1.42L.8-.9H-.8z" fill={color} />
      <path d="M-.54-1.34Q0-1.4.54-1.34L.68-.92H-.68z" fill="#27343B" />
      <rect x="-.93" y="-.94" width="1.86" height=".7" rx=".14" fill={color} />
      <rect x="-.93" y="-.4" width="1.86" height=".16" rx=".06" fill="#0004" />
      {reflection > 0 ? (
        <g fill="#fff">
          <path d="M-.84-.9H.84L.8-.82H-.8z" opacity={0.2 * reflection} />
          {reflection > 1 ? <path d="M-.4-1.34L-.1-1.37-.3-.94-.6-.92z" opacity={0.14 * reflection} /> : null}
        </g>
      ) : null}
      <g fill={incoming ? "#FFF3CF" : "#E5382B"}>
        <rect x="-.86" y="-.76" width=".34" height=".15" rx=".05" />
        <rect x=".52" y="-.76" width=".34" height=".15" rx=".05" />
      </g>
      <rect x="-.24" y="-.6" width=".48" height=".16" fill="#E9ECEC" />
    </g>
  );
}

export default memo(Scene);

/** Mira em cruz, desenhada em pixels inteiros. `zoom` amplia a mesma mira. */
export function Crosshair({ aim, zoom, className }: { aim: Aim; zoom: number; className?: string }) {
  const thick = aim.thickness * 2;
  const long = aim.size * 4;
  const gap = aim.gap + 5;
  const bars = [
    [gap, -thick / 2, long, thick],
    [-gap - long, -thick / 2, long, thick],
    [-thick / 2, gap, thick, long],
    [-thick / 2, -gap - long, thick, long],
    ...(aim.dot ? [[-thick / 2, -thick / 2, thick, thick]] : []),
  ];
  return (
    <svg viewBox="-60 -60 120 120" width={120 * zoom} height={120 * zoom} shapeRendering="crispEdges" aria-hidden="true" className={className}>
      {aim.outline ? bars.map(([x, y, w, h], i) => <rect key={i} x={x - 1} y={y - 1} width={w + 2} height={h + 2} fill="#000" />) : null}
      {bars.map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={aim.color} />
      ))}
    </svg>
  );
}
