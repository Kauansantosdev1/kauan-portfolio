import { useEffect, useState, type FormEvent } from "react";
import CaseFolder from "./CaseFolder";
import { PageTop } from "./Layout";
import { areas, BASE } from "./data";

const steps = [
  { title: "Você conta o que aconteceu", text: "Sem termos técnicos. Um resumo já basta para começar." },
  { title: "Lemos os documentos", text: "Conferimos prazos, valores e o que ainda falta reunir." },
  { title: "Explicamos os caminhos", text: "Você recebe as opções por escrito, com riscos e custos." },
  { title: "Você decide", text: "Só seguimos depois do seu aceite, e avisamos a cada mudança no caso." },
];

export function Inicio() {
  return (
    <>
      <div className="on-dark bg-[linear-gradient(to_bottom,#12203F_0,#12203F_calc(100%_-_9rem),#EEF1F6_calc(100%_-_9rem))] pt-8 sm:pt-12">
        <div className="wrap">
          <h1 className="max-w-4xl text-[2.6rem] leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            Conte o que aconteceu. Nós explicamos o próximo passo.
          </h1>
          <p className="mb-10 mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            Escolha a aba mais parecida com a sua situação e veja o que separar antes da conversa.
          </p>
          <CaseFolder />
        </div>
      </div>

      <section aria-labelledby="como" className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.4fr] lg:py-28">
        <div>
          <h2 id="como" className="text-4xl leading-tight sm:text-5xl">
            Você entende o caso antes de assinar
          </h2>
          <a href={`${BASE}escritorio/`} className="mt-6 inline-block py-2 font-semibold underline underline-offset-4 hover:no-underline">
            Conhecer o escritório
          </a>
        </div>
        <Steps />
      </section>
    </>
  );
}

function Steps() {
  return (
    <ol className="space-y-8">
      {steps.map((step, index) => (
        <li key={step.title} className="grid grid-cols-[3rem_1fr] items-baseline">
          <span aria-hidden="true" className="font-display text-3xl font-semibold text-[#8A6620]">
            {index + 1}
          </span>
          <div>
            <h3 className="text-2xl">{step.title}</h3>
            <p className="mt-1.5 max-w-lg leading-relaxed text-slate">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Areas() {
  return (
    <>
      <PageTop title="Cinco áreas, explicadas sem juridiquês">
        Veja o que cada uma resolve e quais documentos ajudam na primeira conversa.
      </PageTop>
      <div className="wrap grid gap-12 py-14 lg:grid-cols-[14rem_1fr] lg:gap-20 lg:py-20">
        <nav aria-label="Áreas de atuação" className="lg:sticky lg:top-10 lg:self-start">
          <ul className="flex flex-wrap gap-x-6 lg:block">
            {areas.map((area) => (
              <li key={area.id}>
                <a href={`#${area.id}`} className="block py-2.5 font-semibold underline-offset-4 hover:underline">
                  {area.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-20">
          {areas.map((area) => (
            <section key={area.id} id={area.id} aria-labelledby={`${area.id}-titulo`} className="scroll-mt-10">
              <h2 id={`${area.id}-titulo`} className="text-4xl">
                {area.name}
              </h2>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate">{area.text}</p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-xl">O que resolvemos</h3>
                  <ul className="mt-3 space-y-2">
                    {area.cases.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl">O que trazer</h3>
                  <ul className="mt-3 space-y-2">
                    {area.documents.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-8 max-w-2xl border-l-4 border-manila-dark pl-4 leading-relaxed">{area.note}</p>
              <a href={`${BASE}contato/?caso=${area.id}`} className="btn btn-navy mt-8">
                Falar sobre {area.tab.toLowerCase()}
              </a>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

const questions = [
  { q: "Preciso ter todos os documentos?", a: "Não. Traga o que tiver. Na conversa, dizemos o que falta e onde conseguir." },
  { q: "Dá para resolver sem processo?", a: "Em muitos casos, sim. Um acordo ou uma notificação pode bastar, e essa opção é avaliada primeiro." },
  { q: "O atendimento pode ser online?", a: "Sim. A conversa pode ser por vídeo, e os documentos podem ser enviados em foto ou PDF." },
  { q: "Como acompanho o meu caso?", a: "Você recebe um aviso a cada mudança, com uma explicação do que ela significa." },
];

export function Escritorio() {
  return (
    <>
      <PageTop title="Um advogado responsável, do começo ao fim">
        Quem ouve o seu caso é quem cuida dele. Você não precisa repetir a história a cada contato.
      </PageTop>

      <section aria-labelledby="atendimento" className="wrap grid gap-10 py-16 lg:grid-cols-[1fr_1.4fr] lg:py-24">
        <h2 id="atendimento" className="text-4xl leading-tight sm:text-5xl">
          Como é o atendimento
        </h2>
        <Steps />
      </section>

      <section aria-labelledby="duvidas" className="bg-white">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-[1fr_1.4fr] lg:py-24">
          <h2 id="duvidas" className="text-4xl leading-tight sm:text-5xl">
            Dúvidas antes da primeira conversa
          </h2>
          <div className="divide-y divide-navy/20 border-y border-navy/20">
            {questions.map(({ q, a }) => (
              <details key={q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden="true" className="text-2xl font-normal transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-xl pb-6 leading-relaxed text-slate">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap flex flex-wrap items-center justify-between gap-6 py-16">
        <p className="font-display text-3xl font-semibold">Quer contar o seu caso?</p>
        <a href={`${BASE}contato/`} className="btn btn-navy">
          Ir para o contato
        </a>
      </div>
    </>
  );
}

type Errors = { nome?: string; telefone?: string };

export function Contato() {
  const [caso, setCaso] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const area = areas.find((item) => item.id === caso);

  // Quem veio de uma aba da pasta já chega com o assunto escolhido.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("caso");
    if (areas.some((item) => item.id === id)) setCaso(id as string);
  }, []);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found: Errors = {};
    if (!String(data.get("nome")).trim()) found.nome = "Escreva seu nome.";
    if (String(data.get("telefone")).replace(/\D/g, "").length < 10) found.telefone = "Escreva o telefone com DDD.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) (form.elements.namedItem(first) as HTMLElement).focus();
    setSent(!first);
  };

  return (
    <>
      <PageTop title="Conte o que aconteceu">
        Um resumo já ajuda. Não envie documentos nem dados sigilosos neste primeiro contato.
      </PageTop>
      <div className="wrap grid gap-12 py-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20 lg:py-20">
        <form onSubmit={onSubmit} noValidate className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="nome" className="mb-2 block font-semibold">
                Nome
              </label>
              <input id="nome" name="nome" autoComplete="name" className="field" aria-invalid={Boolean(errors.nome)} aria-describedby={errors.nome ? "nome-erro" : undefined} />
              {errors.nome ? <p id="nome-erro" className="mt-2 text-sm font-semibold text-[#A3261B]">{errors.nome}</p> : null}
            </div>
            <div>
              <label htmlFor="telefone" className="mb-2 block font-semibold">
                Telefone com DDD
              </label>
              <input id="telefone" name="telefone" type="tel" autoComplete="tel" className="field" aria-invalid={Boolean(errors.telefone)} aria-describedby={errors.telefone ? "telefone-erro" : undefined} />
              {errors.telefone ? <p id="telefone-erro" className="mt-2 text-sm font-semibold text-[#A3261B]">{errors.telefone}</p> : null}
            </div>
          </div>
          <div>
            <label htmlFor="caso" className="mb-2 block font-semibold">
              Assunto
            </label>
            <select id="caso" name="caso" value={caso} onChange={(event) => setCaso(event.target.value)} className="field">
              <option value="">Ainda não sei</option>
              {areas.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="resumo" className="mb-2 block font-semibold">
              O que aconteceu? (opcional)
            </label>
            <textarea id="resumo" name="resumo" rows={5} className="field resize-y" />
          </div>
          <button type="submit" className="btn btn-navy w-full sm:w-auto">
            Enviar resumo
          </button>
          <div role="status">
            {sent ? (
              <p className="border-l-4 border-manila-dark bg-white p-5 leading-relaxed">
                <strong>Nada foi enviado: este site é uma demonstração.</strong> Em um site real, o escritório
                receberia agora o seu resumo.
              </p>
            ) : null}
          </div>
        </form>

        <aside aria-label="Documentos para separar" className="self-start rounded-xl bg-manila p-3">
          <div className="bg-white p-6 sm:p-8">
            <h2 className="text-2xl">{area ? "Para esta conversa, separe" : "Ainda não sabe o assunto?"}</h2>
            {area ? (
              <>
                <ul className="mt-4 divide-y divide-navy/15 border-y border-navy/15">
                  {area.documents.map((item) => (
                    <li key={item} className="py-3">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 leading-relaxed text-slate">{area.note}</p>
              </>
            ) : (
              <p className="mt-3 leading-relaxed text-slate">
                Tudo bem. Descreva a situação com as suas palavras. Se preferir, escolha uma opção em Assunto
                para ver os documentos que ajudam.
              </p>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
