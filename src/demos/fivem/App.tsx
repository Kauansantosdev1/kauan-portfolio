import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { whatsappLink } from "../../data/site";
import { aimText, bindsText, cleanCommand, colors, graphicsText, keys, options, presets, START, type Aim, type Graphics, type Profile } from "./data";
import Scene, { Crosshair } from "./Scene";

const HIRE = whatsappLink("Olá, Kauan! Vi o FiveM Optimizer no seu portfólio e quero conversar sobre um projeto.");
const STORE = "fivem-optimizer";

const tabs = [
  { id: "graficos", label: "Gráficos" },
  { id: "mira", label: "Mira" },
  { id: "teclas", label: "Teclas" },
] as const;
type Tab = (typeof tabs)[number]["id"];

const same = (a: Graphics, b: Graphics) => options.every(({ key }) => a[key] === b[key]);

export default function FivemApp() {
  const [profile, setProfile] = useState<Profile>(START);
  const [tab, setTab] = useState<Tab>("graficos");
  const loaded = useRef(false);

  // O perfil fica salvo só neste navegador.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) ?? "null") as Profile | null;
      if (saved?.graphics && saved.aim && Array.isArray(saved.binds)) setProfile(saved);
    } catch {
      /* Sem armazenamento, o painel funciona igual: só não lembra das escolhas. */
    }
  }, []);
  useEffect(() => {
    if (!loaded.current) {
      loaded.current = true;
      return;
    }
    try {
      localStorage.setItem(STORE, JSON.stringify(profile));
    } catch {
      /* idem */
    }
  }, [profile]);

  const set = (change: Partial<Profile>) => setProfile((old) => ({ ...old, ...change }));

  const onTabKey = (event: KeyboardEvent) => {
    const move = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!move) return;
    const next = tabs[(tabs.findIndex((item) => item.id === tab) + move + tabs.length) % tabs.length].id;
    setTab(next);
    document.getElementById(`aba-${next}`)?.focus();
  };

  return (
    <div className="flex min-h-screen flex-col">
      <aside aria-label="Sobre este projeto" className="on-dark bg-asphalt text-[0.8125rem] leading-5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-x-8 px-4 py-1 sm:px-6">
          <p className="py-1.5">Estudo de interface. Sem vínculo com o FiveM, a Cfx.re ou a Rockstar Games.</p>
          <p className="flex gap-6">
            <a href="/#projetos" className="py-1.5 underline-offset-4 hover:underline">
              Portfólio de Kauan Santos
            </a>
            <a href={HIRE} target="_blank" rel="noopener noreferrer" className="py-1.5 underline-offset-4 hover:underline">
              Solicitar um projeto
            </a>
          </p>
        </div>
      </aside>

      <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 bg-sign px-4 py-3 sm:px-6">
        <h1 className="text-2xl leading-none">FiveM Optimizer</h1>
        <p className="font-medium text-asphalt">Monte seu perfil, veja o resultado e copie para o jogo.</p>
      </header>

      <main className="flex flex-1 flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_27rem]">
        {/* No celular a rua fica presa no topo, para ver cada ajuste enquanto se escolhe. */}
        <div className="contents lg:sticky lg:top-0 lg:flex lg:h-[calc(100vh-5.5rem)] lg:max-h-[62rem] lg:min-h-[36rem] lg:flex-col lg:self-start">
          <figure className="sticky top-0 z-10 aspect-[2/1] max-h-[40vh] w-full shrink-0 overflow-hidden bg-asphalt lg:relative lg:aspect-auto lg:max-h-none lg:min-h-0 lg:flex-1">
            <Scene graphics={profile.graphics} />
            <Crosshair aim={profile.aim} zoom={1} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
            {tab === "mira" ? (
              <div className="absolute bottom-2 left-2 overflow-hidden rounded-md border-4 border-white bg-[#5A5E61]">
                <Crosshair aim={profile.aim} zoom={2} className="h-24 w-24 sm:h-48 sm:w-48" />
              </div>
            ) : null}
            <figcaption className="absolute right-3 top-3 rounded bg-asphalt px-2.5 py-1 text-sm text-white">
              Ilustração, não é imagem do jogo
            </figcaption>
          </figure>
          <div className="order-last shrink-0 lg:order-none">
            <Output tab={tab} profile={profile} />
          </div>
        </div>

        <div className="bg-panel">
          <div role="tablist" aria-label="Ajustes" onKeyDown={onTabKey} className="grid grid-cols-3 border-b border-line">
            {tabs.map((item) => (
              <button
                key={item.id}
                id={`aba-${item.id}`}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                aria-controls="painel"
                tabIndex={tab === item.id ? 0 : -1}
                onClick={() => setTab(item.id)}
                className={`min-h-14 border-b-4 font-display text-lg font-bold text-asphalt ${
                  tab === item.id ? "border-asphalt" : "border-transparent hover:border-line"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div id="painel" role="tabpanel" aria-labelledby={`aba-${tab}`} className="p-4 sm:p-6">
            {tab === "graficos" ? <GraphicsPanel value={profile.graphics} onChange={(graphics) => set({ graphics })} /> : null}
            {tab === "mira" ? <AimPanel value={profile.aim} onChange={(aim) => set({ aim })} /> : null}
            {tab === "teclas" ? <BindsPanel value={profile.binds} onChange={(binds) => set({ binds })} /> : null}
          </div>
        </div>
      </main>

      <footer className="px-4 py-6 sm:px-6">
        Design e desenvolvimento por{" "}
        <a href="/" className="font-medium text-asphalt underline underline-offset-4">
          Kauan Santos
        </a>
      </footer>
    </div>
  );
}

const guide: Record<Tab, { title: string; text: string }> = {
  graficos: {
    title: "Linhas para o gta5_settings.xml",
    text: "Feche o jogo, faça uma cópia do arquivo na pasta CitizenFX e troque só estas linhas. No menu de gráficos do jogo, o efeito é o mesmo.",
  },
  mira: { title: "Comando da mira", text: "No jogo, abra o console com F8, cole e aperte Enter. Alguns servidores bloqueiam a mira personalizada." },
  teclas: { title: "Comandos das teclas", text: "No jogo, abra o console com F8, cole uma linha por vez e aperte Enter. Os comandos disponíveis dependem do servidor." },
};

function Output({ tab, profile }: { tab: Tab; profile: Profile }) {
  const [status, setStatus] = useState<"" | "ok" | "erro">("");
  const code = useRef<HTMLPreElement>(null);
  const text = tab === "graficos" ? graphicsText(profile.graphics) : tab === "mira" ? aimText(profile.aim) : bindsText(profile.binds);

  useEffect(() => setStatus(""), [text]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("ok");
    } catch {
      // Sem permissão para copiar: deixa o texto selecionado para a pessoa copiar.
      getSelection()?.selectAllChildren(code.current!);
      setStatus("erro");
    }
  };

  return (
    <section aria-labelledby="saida" className="on-dark shrink-0 bg-asphalt p-4 text-white sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-[60ch]">
          <h2 id="saida" className="text-xl text-white">
            {guide[tab].title}
          </h2>
          <p className="mt-1 text-white/80">{guide[tab].text}</p>
        </div>
        <button type="button" onClick={copy} disabled={!text} className="btn w-full disabled:opacity-50 sm:w-36">
          {status === "ok" ? "Copiado" : "Copiar"}
        </button>
      </div>
      <pre ref={code} tabIndex={0} aria-label={guide[tab].title} className="mt-4 max-h-44 overflow-auto whitespace-pre-wrap break-words rounded-md bg-black/35 p-4 font-mono text-sm leading-relaxed">
        {text || "Adicione uma tecla com comando para gerar o texto."}
      </pre>
      <p role="status" className="sr-only">
        {status === "ok" ? "Texto copiado." : ""}
      </p>
      {status === "erro" ? <p className="mt-2">Não foi possível copiar. O texto está selecionado: use Ctrl+C.</p> : null}
    </section>
  );
}

type SegmentsProps<T> = { name: string; legend: ReactNode; items: [string, T][]; value: T | undefined; onChange: (value: T) => void };

function Segments<T extends string | number | boolean>({ name, legend, items, value, onChange }: SegmentsProps<T>) {
  return (
    <fieldset>
      <legend className="mb-2">{legend}</legend>
      <div className="grid auto-cols-fr grid-flow-col gap-1 rounded-lg bg-concrete p-1">
        {items.map(([label, option]) => (
          <label key={label}>
            <input type="radio" name={name} className="sr-only" checked={value === option} onChange={() => onChange(option)} />
            <span className="segment h-full">{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const Legend = ({ title, children }: { title: string; children?: string }) => (
  <>
    <span className="block font-semibold text-asphalt">{title}</span>
    {children ? <span className="block text-[0.9375rem]">{children}</span> : null}
  </>
);

function GraphicsPanel({ value, onChange }: { value: Graphics; onChange: (value: Graphics) => void }) {
  const current = presets.find((item) => same(item.values, value))?.name;
  return (
    <div className="space-y-6">
      <Segments
        name="perfil"
        legend={<Legend title={current ? "Perfil pronto" : "Perfil pronto (agora: personalizado)"} />}
        items={presets.map((item) => [item.name, item.name])}
        value={current}
        onChange={(name) => onChange(presets.find((item) => item.name === name)!.values)}
      />
      {options.map((item) => (
        <Segments
          key={item.key}
          name={item.key}
          legend={<Legend title={item.label}>{item.hint}</Legend>}
          items={item.levels}
          value={value[item.key]}
          onChange={(level) => onChange({ ...value, [item.key]: level })}
        />
      ))}
    </div>
  );
}

function AimPanel({ value, onChange }: { value: Aim; onChange: (value: Aim) => void }) {
  const set = (change: Partial<Aim>) => onChange({ ...value, ...change });
  const slider = (label: string, key: "size" | "gap" | "thickness", min: number, max: number, step: number) => (
    <label className="block">
      <span className="flex justify-between font-semibold text-asphalt">
        {label}
        <span>{String(value[key]).replace(".", ",")}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value[key]} onChange={(event) => set({ [key]: Number(event.target.value) })} />
    </label>
  );
  return (
    <div className="space-y-6">
      {slider("Tamanho", "size", 1, 10, 0.5)}
      {slider("Espaço no centro", "gap", -4, 8, 1)}
      {slider("Espessura", "thickness", 0.5, 3, 0.5)}
      <fieldset>
        <legend className="mb-3 font-semibold text-asphalt">Cor: {colors.find((item) => item.value === value.color)?.name}</legend>
        <div className="flex flex-wrap gap-3">
          {colors.map((item) => (
            <label key={item.value}>
              <input type="radio" name="cor" className="peer sr-only" checked={value.color === item.value} onChange={() => set({ color: item.value })} />
              <span
                className="block h-11 w-11 cursor-pointer rounded-md border border-black/40 ring-asphalt ring-offset-2 ring-offset-panel peer-checked:ring-[3px] peer-focus-visible:ring-[3px]"
                style={{ background: item.value }}
              />
              <span className="sr-only">{item.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <Segments name="ponto" legend={<Legend title="Ponto no centro" />} items={[["Sem ponto", false], ["Com ponto", true]]} value={value.dot} onChange={(dot) => set({ dot })} />
      <Segments
        name="contorno"
        legend={<Legend title="Contorno preto">Ajuda a enxergar a mira em fundos claros.</Legend>}
        items={[["Sem contorno", false], ["Com contorno", true]]}
        value={value.outline}
        onChange={(outline) => set({ outline })}
      />
    </div>
  );
}

function BindsPanel({ value, onChange }: { value: Profile["binds"]; onChange: (value: Profile["binds"]) => void }) {
  const free = keys.find((key) => !value.some((bind) => bind.key === key));
  const update = (id: number, change: { key?: string; command?: string }) =>
    onChange(value.map((bind) => (bind.id === id ? { ...bind, ...change } : bind)));

  return (
    <div>
      <p>Escolha a tecla e o comando que ela executa. Digite sem a barra: por exemplo, "e sit" em vez de "/e sit".</p>
      <ul className="mt-5 space-y-5">
        {value.map((bind) => (
          <li key={bind.id} className="grid grid-cols-[7.5rem_1fr] gap-x-3 gap-y-2 border-b border-line pb-5">
            <label>
              <span className="mb-1 block font-semibold text-asphalt">Tecla</span>
              <select value={bind.key} onChange={(event) => update(bind.id, { key: event.target.value })} className="field">
                {keys.map((key) => (
                  <option key={key} disabled={key !== bind.key && value.some((other) => other.key === key)}>
                    {key}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="mb-1 block font-semibold text-asphalt">Comando</span>
              <input
                value={bind.command}
                maxLength={80}
                autoCapitalize="none"
                spellCheck={false}
                onChange={(event) => update(bind.id, { command: cleanCommand(event.target.value) })}
                className="field"
              />
            </label>
            <button
              type="button"
              onClick={() => onChange(value.filter((other) => other.id !== bind.id))}
              className="col-start-2 min-h-11 justify-self-end font-medium text-asphalt underline underline-offset-4"
            >
              Remover<span className="sr-only"> tecla {bind.key}</span>
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        disabled={!free}
        onClick={() => free && onChange([...value, { id: Math.max(0, ...value.map((bind) => bind.id)) + 1, key: free, command: "" }])}
        className="btn mt-5 w-full disabled:opacity-50"
      >
        Adicionar tecla
      </button>
    </div>
  );
}
