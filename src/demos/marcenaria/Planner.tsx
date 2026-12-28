import { finishes, LIMITS, meters, moduleCount, modules, type Finish, type Module, type Plan } from "./data";

type Props = { plan: Plan; onChange: (plan: Plan) => void };

/** Desenhador: a vista frontal do armário, em escala, com as cotas atualizadas a cada mudança. */
export default function Planner({ plan, onChange }: Props) {
  const count = moduleCount(plan.width);
  const set = (change: Partial<Plan>) => onChange({ ...plan, ...change });
  const cycle = (index: number) =>
    set({
      open: true,
      parts: plan.parts.map((part, i) => (i === index ? modules[(modules.indexOf(part) + 1) % modules.length] : part)),
    });

  return (
    <div className="grid border border-line bg-white lg:grid-cols-[1fr_23rem]">
      <div className="flex items-center bg-mist p-3 sm:p-8">
        <Elevation plan={plan} onModule={cycle} />
      </div>

      <div className="space-y-6 border-t border-line p-5 sm:p-8 lg:border-l lg:border-t-0">
        <Slider label="Largura" value={plan.width} limits={LIMITS.width} step={10} onChange={(width) => set({ width })} />
        <Slider label="Altura" value={plan.height} limits={LIMITS.height} step={5} onChange={(height) => set({ height })} />

        <fieldset>
          <legend className="font-semibold text-ink">Acabamento: {finishes.find((item) => item.id === plan.finish)!.name}</legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {finishes.map((item) => (
              <label key={item.id} className="relative">
                <input
                  type="radio"
                  name="acabamento"
                  className="peer sr-only"
                  checked={plan.finish === item.id}
                  onChange={() => set({ finish: item.id })}
                />
                <span
                  className="block h-11 w-11 cursor-pointer rounded-[3px] border border-black/25 ring-chalk ring-offset-2 peer-checked:ring-[3px] peer-focus-visible:ring-[3px]"
                  style={{ background: item.color }}
                />
                <span className="sr-only">{item.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-semibold text-ink">Portas</legend>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {[true, false].map((open) => (
              <label key={String(open)}>
                <input type="radio" name="portas" className="sr-only" checked={plan.open === open} onChange={() => set({ open })} />
                <span className="choice">{open ? "Ver por dentro" : "Fechadas"}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-semibold text-ink">Interior, da esquerda para a direita</legend>
          <div className="mt-3 space-y-2">
            {plan.parts.slice(0, count).map((part, index) => (
              <label key={index} className="flex items-center gap-4">
                <span className="w-20 shrink-0 text-[0.9375rem]">Módulo {index + 1}</span>
                <select
                  value={part}
                  onChange={(event) =>
                    set({ open: true, parts: plan.parts.map((old, i) => (i === index ? (event.target.value as Module) : old)) })
                  }
                  className="field py-2"
                >
                  {modules.map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </fieldset>

        <a href="#orcamento" className="btn w-full">
          Pedir orçamento deste desenho
        </a>
      </div>
    </div>
  );
}

type SliderProps = { label: string; value: number; limits: readonly [number, number]; step: number; onChange: (value: number) => void };

function Slider({ label, value, limits, step, onChange }: SliderProps) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between font-semibold text-ink">
        {label}
        <span>{meters(value)}</span>
      </span>
      <input
        type="range"
        min={limits[0]}
        max={limits[1]}
        step={step}
        value={value}
        aria-valuetext={meters(value)}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

const BLUE = "#1B45C4";
const FLOOR = 316;

function Elevation({ plan, onModule }: { plan: Plan; onModule: (index: number) => void }) {
  const { width, height, open } = plan;
  const count = moduleCount(width);
  const finish = finishes.find((item) => item.id === plan.finish)!;
  const left = 46 + (400 - width) / 2;
  const top = FLOOR - height;
  const each = width / count;

  return (
    <svg
      viewBox="0 0 560 366"
      className="h-auto w-full"
      role="img"
      aria-label={`Vista frontal do armário: ${meters(width)} de largura por ${meters(height)} de altura, ${count} módulos`}
    >
      <defs>
        <pattern id="veio" width="26" height="120" patternUnits="userSpaceOnUse">
          <rect width="26" height="120" fill={finish.color} />
          {finish.grain ? (
            <g fill="none" stroke={finish.grain} strokeWidth=".7" opacity=".75">
              <path d="M4 0C2 30 8 50 5 80S4 105 4 120M11 0c3 22-3 42 0 66s1 34 0 54M18 0c-2 34 4 52 1 78s-2 26-1 42M23 0c1 40-3 60 0 120" />
            </g>
          ) : null}
        </pattern>
      </defs>

      {/* Piso e uma porta comum de 2,10 m, para dar noção de tamanho */}
      <line x1="0" x2="560" y1={FLOOR} y2={FLOOR} stroke="#12161F" strokeWidth="1.5" />
      <g stroke="#7C8698" fill="none">
        <rect x="474" y={FLOOR - 210} width="76" height="210" fill="#fff" />
        <circle cx="483" cy={FLOOR - 100} r="2.6" />
      </g>
      <text x="512" y={FLOOR + 17} textAnchor="middle" fontSize="11" fill="#454C59">
        porta de 2,10 m
      </text>

      <g stroke={finish.edge} strokeWidth="1.2">
        <rect x={left} y={top} width={width} height={height} fill="url(#veio)" />
        <rect x={left} y={FLOOR - 8} width={width} height="8" fill={finish.edge} />
      </g>
      {Array.from({ length: count }, (_, index) => {
        const x = left + index * each;
        return (
          <g key={index} onClick={() => onModule(index)} className="cursor-pointer">
            {open ? (
              <Inside x={x + 3} y={top + 4} w={each - 6} h={height - 16} kind={plan.parts[index]} finish={finish} />
            ) : (
              <Doors x={x} y={top} w={each} h={height - 8} finish={finish} />
            )}
          </g>
        );
      })}

      {/* Cotas */}
      <g stroke={BLUE} strokeWidth="1.2" fill="none">
        <path d={`M${left} ${FLOOR + 14}v16M${left + width} ${FLOOR + 14}v16M${left} ${FLOOR + 24}h${width}`} />
        <path d={`M${left - 24} ${top}h16M${left - 24} ${FLOOR}h16M${left - 16} ${top}V${FLOOR}`} />
        <path d={`M${left - 4} ${FLOOR + 28}l8-8M${left + width - 4} ${FLOOR + 28}l8-8M${left - 20} ${top + 4}l8-8M${left - 20} ${FLOOR + 4}l8-8`} />
      </g>
      <g fill={BLUE} fontSize="14" fontWeight="700" textAnchor="middle">
        <text x={left + width / 2} y={FLOOR + 42}>
          {meters(width)}
        </text>
        <text transform={`translate(${left - 24} ${top + height / 2}) rotate(-90)`}>{meters(height)}</text>
      </g>
    </svg>
  );
}

type BoxProps = { x: number; y: number; w: number; h: number; finish: Finish };

function Doors({ x, y, w, h, finish }: BoxProps) {
  const pair = w > 55;
  return (
    <g stroke={finish.edge} strokeWidth="1.2" fill="none">
      <rect x={x} y={y} width={w} height={h} fill="transparent" />
      {pair ? <line x1={x + w / 2} x2={x + w / 2} y1={y} y2={y + h} /> : null}
      <g strokeWidth="2.4" strokeLinecap="round">
        <line x1={x + w / 2 - 5} x2={x + w / 2 - 5} y1={y + h * 0.45} y2={y + h * 0.58} />
        {pair ? <line x1={x + w / 2 + 5} x2={x + w / 2 + 5} y1={y + h * 0.45} y2={y + h * 0.58} /> : null}
      </g>
    </g>
  );
}

const CLOTHES = ["#33415C", "#E8E3D9", "#8C3B32", "#6F7F8F", "#1F2933", "#C6B79B", "#4C6A5C", "#D9DEE6"];

function Inside({ x, y, w, h, kind, finish }: BoxProps & { kind: Module }) {
  const shelf = (at: number) => <rect key={at} x={x} y={y + at} width={w} height="3" fill={finish.color} stroke={finish.edge} strokeWidth=".6" />;
  const hangers = Math.floor((w - 14) / 7.5);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={finish.edge} opacity=".88" />
      <rect x={x} y={y} width={w} height={h} fill="#fff" opacity=".16" />
      {shelf(36)}
      <rect x={x + w * 0.14} y={y + 16} width={w * 0.5} height="20" fill="#D8CDBB" stroke="#0002" />

      {kind === "Cabideiro" ? (
        <g>
          <line x1={x} x2={x + w} y1={y + 50} y2={y + 50} stroke="#D3D8DE" strokeWidth="2.4" />
          {Array.from({ length: hangers }, (_, i) => {
            const long = 74 + ((i * 37) % 34);
            return <path key={i} d={`M${x + 9 + i * 7.5} 0m0 ${y + 50}l-4 7v${long}h7v-${long}z`} fill={CLOTHES[i % CLOTHES.length]} />;
          })}
          {shelf(h - 34)}
          {[0.2, 0.55].map((at) => (
            <path key={at} d={`M${x + w * at} ${y + h}v-9h7l9 5v4z`} fill="#E8E3D9" />
          ))}
        </g>
      ) : null}

      {kind === "Prateleiras"
        ? Array.from({ length: 4 }, (_, i) => {
            const gap = (h - 36) / 5;
            const at = 36 + gap * (i + 1);
            return (
              <g key={i}>
                {shelf(at)}
                {[0, 1, 2].map((k) => (
                  <rect key={k} x={x + w * (i % 2 ? 0.42 : 0.1)} y={y + at - 6 * (k + 1)} width={w * 0.44} height="5.2" fill={CLOTHES[(i * 3 + k) % CLOTHES.length]} />
                ))}
              </g>
            );
          })
        : null}

      {kind === "Gavetas" ? (
        <g>
          {shelf(h * 0.42)}
          <rect x={x + w * 0.2} y={y + h * 0.42 - 18} width={w * 0.34} height="18" fill="#6F7F8F" />
          {Array.from({ length: 4 }, (_, i) => {
            const start = h * 0.42 + 3;
            const size = (h - start) / 4;
            return (
              <g key={i} stroke={finish.edge}>
                <rect x={x} y={y + start + i * size} width={w} height={size} fill={finish.color} />
                <line x1={x + w * 0.36} x2={x + w * 0.64} y1={y + start + i * size + 9} y2={y + start + i * size + 9} strokeWidth="2.4" strokeLinecap="round" />
              </g>
            );
          })}
        </g>
      ) : null}
    </g>
  );
}
