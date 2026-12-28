import { useState, type FormEvent } from "react";
import { whatsappLink } from "../../data/site";
import banheiro from "./img/banheiro.jpg";
import cozinha from "./img/cozinha.jpg";
import cristaleira from "./img/cristaleira.jpg";
import sala from "./img/sala.jpg";
import { BASE, describe, questions, START, steps } from "./data";
import Planner from "./Planner";

const HIRE = whatsappLink("Olá, Kauan! Vi a landing page da marcenaria no seu portfólio e quero conversar sobre um projeto.");

const nav = [
  { href: "#desenhe", label: "Desenhe o seu" },
  { href: "#ambientes", label: "Ambientes" },
  { href: "#processo", label: "Como funciona" },
  { href: "#duvidas", label: "Dúvidas" },
];

export default function MarcenariaApp() {
  const [plan, setPlan] = useState(START);
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-3">
        Ir para o conteúdo
      </a>
      <aside aria-label="Sobre este projeto" className="on-blue bg-ink text-[0.8125rem] leading-5 text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 py-1">
          <p className="py-1.5">Projeto conceito. Marcenaria fictícia.</p>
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

      <header className="sticky top-0 z-10 bg-white">
        <div className="wrap flex items-center justify-between gap-6 py-3.5">
          <a href={BASE} className="text-[1.375rem] font-extrabold tracking-[-0.03em] text-ink">
            Varandal
          </a>
          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex gap-9">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="py-2 text-base font-medium text-ink underline-offset-8 hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href="#orcamento" className="btn min-h-11 px-5 py-2 text-base">
            Pedir orçamento
          </a>
        </div>
      </header>

      <main id="conteudo">
        <div className="wrap grid items-end gap-x-16 gap-y-6 pb-10 pt-10 lg:grid-cols-[1.7fr_1fr] lg:pb-14 lg:pt-20">
          <h1 className="text-[clamp(2.75rem,7.4vw,6.5rem)] font-extrabold leading-[0.96] tracking-[-0.045em]">
            Móveis que cabem no centímetro
          </h1>
          <div className="lg:pb-3">
            <p className="max-w-md text-lg">
              Marcenaria sob medida para cozinhas, quartos e salas, do primeiro desenho até a montagem na sua casa.
            </p>
            <a href="#desenhe" className="btn mt-6">
              Desenhar meu armário
            </a>
          </div>
        </div>

        <div className="relative">
          <img src={cozinha} alt="Cozinha com ilha branca e armários de carvalho" width={2000} height={1000} className="h-[22rem] w-full object-cover sm:h-auto" />
          <HeroMeasures />
        </div>

        <section id="desenhe" aria-labelledby="desenhe-titulo" className="wrap scroll-mt-16 py-16 lg:py-28">
          <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-2">
            <h2 id="desenhe-titulo" className="title">
              Desenhe o seu armário
            </h2>
            <p className="max-w-xl">
              Ajuste as medidas do espaço e escolha o que vai dentro. O desenho está em escala e segue junto com o seu
              pedido de orçamento.
            </p>
          </div>
          <div className="mt-10">
            <Planner plan={plan} onChange={setPlan} />
          </div>
        </section>

        <section id="ambientes" aria-labelledby="ambientes-titulo" className="scroll-mt-16 bg-mist py-16 lg:py-28">
          <div className="wrap">
            <h2 id="ambientes-titulo" className="title">
              Ambientes
            </h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 lg:grid-cols-[1fr_1.25fr]">
              <Room src={cristaleira} width={1000} height={1250} title="Cozinha" className="lg:row-span-2">
                Cristaleira embutida, ripado e bancada na mesma linha, com espaço previsto para cada eletrodoméstico.
              </Room>
              <Room src={sala} width={1400} height={933} title="Sala">
                Painel de madeira e rack suspenso, com a fiação escondida atrás do móvel.
              </Room>
              <Room src={banheiro} width={1400} height={933} title="Banheiro">
                Gabinete e torre em chapa resistente à umidade, afastados do piso para facilitar a limpeza.
              </Room>
            </div>
          </div>
        </section>

        <section id="processo" aria-labelledby="processo-titulo" className="on-blue scroll-mt-16 bg-chalk py-16 text-white lg:py-28">
          <div className="wrap">
            <h2 id="processo-titulo" className="title text-white">
              Como funciona
            </h2>
            <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {steps.map((step, index) => (
                <li key={step.title} className="border-t-2 border-white pt-5">
                  <h3 className="text-xl text-white">
                    {index + 1}. {step.title}
                  </h3>
                  <p className="mt-2 text-white/90">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="duvidas" aria-labelledby="duvidas-titulo" className="wrap grid scroll-mt-16 gap-8 py-16 lg:grid-cols-[1fr_1.7fr] lg:gap-16 lg:py-28">
          <h2 id="duvidas-titulo" className="title">
            Dúvidas comuns
          </h2>
          <div className="border-t border-line">
            {questions.map((item) => (
              <details key={item.q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 shrink-0 stroke-chalk stroke-2">
                    <path d="M0 8h16" />
                    <path d="M8 0v16" className="group-open:hidden" />
                  </svg>
                </summary>
                <p className="max-w-2xl pb-6">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <Quote drawing={describe(plan)} />
      </main>

      <footer className="on-blue bg-ink py-12 text-white/80">
        <div className="wrap flex flex-wrap items-baseline justify-between gap-x-12 gap-y-4">
          <p className="text-2xl font-extrabold tracking-[-0.03em] text-white">Varandal</p>
          <p>
            Design e desenvolvimento por{" "}
            <a href="/" className="text-white underline underline-offset-4">
              Kauan Santos
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}

/** Cotas sobre a foto, como em um desenho técnico. Só em telas largas, onde a foto aparece inteira. */
function HeroMeasures() {
  return (
    <svg viewBox="0 0 2000 1000" aria-hidden="true" className="absolute inset-0 hidden h-full w-full sm:block">
      <g stroke="#1B45C4" strokeWidth="4" fill="none">
        <path d="M305 955v-40M1655 955v-40M305 935h1350M293 947l24-24M1643 947l24-24" />
      </g>
      <g fontSize="34" fontWeight="700" textAnchor="middle">
        <rect x="892" y="908" width="176" height="54" fill="#1B45C4" />
        <text x="980" y="947" fill="#fff">
          3,20 m
        </text>
      </g>
    </svg>
  );
}

type RoomProps = { src: string; width: number; height: number; title: string; className?: string; children: string };

function Room({ src, width, height, title, className = "", children }: RoomProps) {
  return (
    <figure className={`flex flex-col ${className}`}>
      <img src={src} alt="" loading="lazy" width={width} height={height} className="min-h-0 w-full flex-1 object-cover" />
      <figcaption className="mt-4 max-w-lg">
        <h3 className="text-xl">{title}</h3>
        <p className="mt-1">{children}</p>
      </figcaption>
    </figure>
  );
}

type FieldName = "nome" | "telefone";

function Quote({ drawing }: { drawing: string }) {
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found: typeof errors = {};
    if (!String(data.get("nome")).trim()) found.nome = "Informe seu nome.";
    if (String(data.get("telefone")).replace(/\D/g, "").length < 10) found.telefone = "Informe o telefone com DDD.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) (form.elements.namedItem(first) as HTMLElement).focus();
    setSent(!first);
  };

  const field = (name: FieldName, label: string, props: { type?: string; autoComplete: string }) => (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-semibold text-ink">
        {label}
      </label>
      <input
        id={name}
        name={name}
        {...props}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${name}-erro` : undefined}
        className="field"
      />
      {errors[name] ? (
        <p id={`${name}-erro`} className="mt-1.5 font-medium text-[#A8201A]">
          {errors[name]}
        </p>
      ) : null}
    </div>
  );

  return (
    <section id="orcamento" aria-labelledby="orcamento-titulo" className="scroll-mt-16 bg-mist py-16 lg:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div>
          <h2 id="orcamento-titulo" className="title">
            Peça um orçamento
          </h2>
          <p className="mt-5 max-w-sm">Envie o desenho que você montou ou conte sobre outro móvel na mensagem.</p>
        </div>
        <form onSubmit={onSubmit} noValidate className="max-w-2xl space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            {field("nome", "Nome", { autoComplete: "name" })}
            {field("telefone", "Telefone", { type: "tel", autoComplete: "tel" })}
          </div>
          <label className="flex cursor-pointer gap-4 border border-line bg-white p-5">
            <input type="checkbox" name="desenho" defaultChecked className="mt-1 h-5 w-5 shrink-0 accent-chalk" />
            <span>
              <span className="font-semibold text-ink">Incluir meu desenho</span>
              <span className="block">{drawing}</span>
            </span>
          </label>
          <div>
            <label htmlFor="mensagem" className="mb-1.5 block font-semibold text-ink">
              Mensagem (opcional)
            </label>
            <textarea id="mensagem" name="mensagem" rows={4} className="field resize-y" />
          </div>
          <button type="submit" className="btn w-full sm:w-auto">
            Enviar pedido
          </button>
          <div role="status">
            {sent ? (
              <p className="border-l-4 border-chalk bg-white p-5 text-ink">
                Esta é uma demonstração: o pedido não foi enviado. Em um site publicado, ele chegaria à marcenaria com o
                desenho.
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
