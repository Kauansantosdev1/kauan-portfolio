import { useRef, useState, type KeyboardEvent } from "react";
import { areas, BASE } from "./data";

/**
 * A pasta do caso: cada aba é uma situação e a folha mostra os documentos para separar.
 * O que a pessoa marca fica guardado enquanto ela troca de aba.
 */
export default function CaseFolder() {
  const [current, setCurrent] = useState(0);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const area = areas[current];
  const done = area.documents.filter((name) => checked[`${area.id}:${name}`]).length;

  const onKeyDown = (event: KeyboardEvent) => {
    const last = areas.length - 1;
    const next = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setCurrent(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Escolha a sua situação" onKeyDown={onKeyDown} className="flex items-end gap-1 sm:gap-2 sm:px-6">
        {areas.map((item, index) => {
          const selected = index === current;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`aba-${item.id}`}
              aria-selected={selected}
              aria-controls="folha"
              tabIndex={selected ? 0 : -1}
              onClick={() => setCurrent(index)}
              className={`min-w-0 flex-1 rounded-t-lg text-xs font-semibold min-[400px]:text-sm text-navy transition-colors sm:text-base ${
                selected ? "h-14 bg-manila" : "h-12 bg-manila-dark hover:bg-manila"
              }`}
            >
              {item.tab}
            </button>
          );
        })}
      </div>

      <div className="rounded-b-xl bg-manila px-3 pb-3 pt-3 shadow-[0_30px_60px_-30px_rgba(18,32,63,0.7)] sm:rounded-t-xl sm:px-6 sm:pb-6 sm:pt-6">
        <div
          key={area.id}
          role="tabpanel"
          id="folha"
          aria-labelledby={`aba-${area.id}`}
          className="grid animate-sheet gap-8 bg-white p-6 text-navy sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14"
        >
          <div className="flex flex-col">
            <h2 className="text-3xl leading-tight sm:text-4xl">{area.situation}</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate">{area.text}</p>
            <p className="mt-6 border-l-4 border-manila-dark pl-4 leading-relaxed">{area.note}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-auto lg:pt-8">
              <a href={`${BASE}contato/?caso=${area.id}`} className="btn btn-navy">
                Falar sobre este caso
              </a>
              <a href={`${BASE}areas/#${area.id}`} className="py-2 font-semibold underline underline-offset-4 hover:no-underline">
                Ver {area.name}
              </a>
            </div>
          </div>

          <fieldset>
            <legend className="font-display text-xl font-semibold">Separe estes documentos</legend>
            <ul className="mt-3 divide-y divide-navy/15 border-y border-navy/15">
              {area.documents.map((name) => {
                const key = `${area.id}:${name}`;
                return (
                  <li key={name}>
                    <label className="flex min-h-14 cursor-pointer items-center gap-4 py-2">
                      <input
                        type="checkbox"
                        checked={Boolean(checked[key])}
                        onChange={(event) => setChecked((all) => ({ ...all, [key]: event.target.checked }))}
                        className="h-5 w-5 shrink-0 accent-navy"
                      />
                      <span className={checked[key] ? "text-slate line-through" : undefined}>{name}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
            <p aria-live="polite" className="mt-4 text-sm text-slate">
              {done === area.documents.length
                ? "Tudo separado. Você já pode falar com o escritório."
                : `${done} de ${area.documents.length} separados. Se faltar algum, a conversa acontece do mesmo jeito.`}
            </p>
          </fieldset>
        </div>
      </div>
    </div>
  );
}
