import { useEffect, useState, type FormEvent } from "react";
import fachada from "./img/fachada.jpg";
import interior from "./img/interior.jpg";
import sala from "./img/sala.jpg";
import { PageTop } from "./Layout";
import { areas, articles, BASE, FIRM, team } from "./data";

export function Inicio() {
  return (
    <>
      <div className="relative">
        <img src={fachada} alt="" width={2000} height={1100} className="h-[42vh] min-h-[17rem] w-full object-cover lg:h-[38rem]" />
        <div className="wrap lg:absolute lg:inset-x-0 lg:bottom-0">
          <div className="bg-white py-10 lg:w-[42rem] lg:-translate-x-10 lg:px-10 lg:pb-4 lg:pt-12">
            <h1 className="title-page">Assessoria jurídica para empresas e famílias</h1>
            <p className="mt-5 max-w-xl text-lg">
              Atuação consultiva e contenciosa em seis áreas do Direito, com acompanhamento direto dos sócios.
            </p>
          </div>
        </div>
      </div>

      <section aria-labelledby="atuacao" className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-28">
        <div>
          <h2 id="atuacao" className="title-section">
            Áreas de atuação
          </h2>
        </div>
        <ul className="border-t border-line">
          {areas.map((area) => (
            <li key={area.id} className="border-b border-line">
              <a href={`${BASE}areas/#${area.id}`} className="group grid gap-1 py-5 sm:grid-cols-[1fr_1.3fr] sm:gap-8">
                <span className="font-display text-[1.375rem] leading-snug text-ink group-hover:text-ruby">{area.name}</span>
                <span className="sm:pt-0.5">{area.summary}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="escritorio" className="bg-fog lg:grid lg:grid-cols-2">
        <img src={interior} alt="" loading="lazy" width={1400} height={1050} className="h-72 w-full object-cover sm:h-96 lg:h-full lg:min-h-[36rem]" />
        <div className="flex max-w-[38rem] flex-col justify-center px-5 py-14 sm:px-10 lg:px-20">
          <h2 id="escritorio" className="title-section">
            O escritório
          </h2>
          <p className="mt-5">
            {FIRM} reúne advogados de formação complementar em uma estrutura enxuta. Cada cliente é atendido por um
            sócio, que responde pela estratégia e pela condução do trabalho.
          </p>
          <p className="mt-4">
            Honorários, escopo e prazos são definidos em contrato antes do início de qualquer serviço.
          </p>
          <p className="mt-7">
            <a href={`${BASE}escritorio/`} className="link">
              Conheça a equipe
            </a>
          </p>
        </div>
      </section>

      <section aria-labelledby="publicacoes" className="wrap py-16 lg:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="publicacoes" className="title-section">
            Publicações
          </h2>
          <a href={`${BASE}publicacoes/`} className="link">
            Todas as publicações
          </a>
        </div>
        <ul className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-12">
          {articles.map((article) => (
            <li key={article.id}>
              <p className="text-[0.9375rem]">{article.area}</p>
              <h3 className="mt-2 text-[1.375rem] leading-snug">
                <a href={`${BASE}publicacoes/#${article.id}`} className="hover:text-ruby">
                  {article.title}
                </a>
              </h3>
              <p className="mt-3">{article.lead}</p>
            </li>
          ))}
        </ul>
      </section>

      <ContactBand />
    </>
  );
}

function ContactBand() {
  return (
    <div className="border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-6 py-12">
        <p className="font-display text-2xl text-ink">Para agendar uma reunião, escreva ao escritório.</p>
        <a href={`${BASE}contato/`} className="btn">
          Entrar em contato
        </a>
      </div>
    </div>
  );
}

export function Escritorio() {
  return (
    <>
      <PageTop title="O escritório">
        Estrutura enxuta, atendimento conduzido pelos sócios e comunicação objetiva em todas as etapas.
      </PageTop>
      <img src={sala} alt="" width={2000} height={900} className="h-64 w-full object-cover sm:h-[30rem]" />

      <section aria-labelledby="conducao" className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-28">
        <h2 id="conducao" className="title-section">
          Como trabalhamos
        </h2>
        <div className="max-w-2xl space-y-5">
          <p>
            O primeiro atendimento serve para compreender o caso e identificar prazos. A partir dele, o cliente recebe
            uma análise escrita com as alternativas disponíveis, os riscos de cada uma e uma proposta de honorários.
          </p>
          <p>
            Contratado o serviço, um sócio assume a condução e permanece como interlocutor até a conclusão. Relatórios
            periódicos informam o andamento, as próximas providências e os documentos necessários.
          </p>
          <p>
            Todas as informações recebidas são protegidas pelo sigilo profissional, inclusive quando o trabalho não é
            contratado.
          </p>
        </div>
      </section>

      <section aria-labelledby="equipe" className="wrap grid gap-8 pb-16 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:pb-28">
        <h2 id="equipe" className="title-section">
          Equipe
        </h2>
        <ul className="border-t border-line">
          {team.map((person) => (
            <li key={person.name} className="grid gap-1 border-b border-line py-6 sm:grid-cols-[1fr_1.3fr] sm:gap-8">
              <div>
                <h3 className="text-[1.375rem] leading-snug">{person.name}</h3>
                <p>{person.role}</p>
              </div>
              <p className="sm:pt-0.5">{person.areas}</p>
            </li>
          ))}
        </ul>
      </section>

      <ContactBand />
    </>
  );
}

export function Areas() {
  return (
    <>
      <PageTop title="Áreas de atuação">
        Consultoria e representação em matérias que se cruzam no dia a dia de empresas e famílias.
      </PageTop>
      <div className="wrap py-8 lg:py-14">
        {areas.map((area) => (
          <section
            key={area.id}
            id={area.id}
            aria-labelledby={`${area.id}-titulo`}
            className="grid scroll-mt-4 gap-6 border-b border-line py-12 last:border-0 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-16"
          >
            <h2 id={`${area.id}-titulo`} className="title-section">
              {area.name}
            </h2>
            <div>
              <p className="max-w-2xl text-lg">{area.text}</p>
              <ul className="mt-7 grid gap-x-10 gap-y-2 text-ink sm:grid-cols-2">
                {area.services.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-8">
                <a href={`${BASE}contato/?area=${area.id}`} className="link">
                  Consultar o escritório<span className="sr-only"> sobre {area.name}</span>
                </a>
              </p>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

export function Publicacoes() {
  return (
    <>
      <PageTop title="Publicações">Notas breves sobre temas recorrentes na rotina de empresas e famílias.</PageTop>
      <div className="wrap py-8 lg:py-14">
        {articles.map((article) => (
          <article
            key={article.id}
            id={article.id}
            className="grid scroll-mt-4 gap-6 border-b border-line py-12 last:border-0 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-16"
          >
            <p>{article.area}</p>
            <div className="max-w-2xl">
              <h2 className="title-section">{article.title}</h2>
              <p className="mt-4 text-lg text-ink">{article.lead}</p>
              <div className="mt-6 space-y-4">
                {article.body.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      <ContactBand />
    </>
  );
}

type FieldName = "nome" | "email" | "mensagem";
type Errors = Partial<Record<FieldName, string>>;

export function Contato() {
  const [area, setArea] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  // Quem veio de uma área já chega com o assunto escolhido.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("area");
    if (id && areas.some((item) => item.id === id)) setArea(id);
  }, []);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: FieldName) => String(data.get(name)).trim();
    const found: Errors = {};
    if (!value("nome")) found.nome = "Informe seu nome.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) found.email = "Informe um e-mail válido.";
    if (!value("mensagem")) found.mensagem = "Descreva brevemente o assunto.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) (form.elements.namedItem(first) as HTMLElement).focus();
    setSent(!first);
  };

  const props = (name: FieldName) => ({
    id: name,
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-erro` : undefined,
  });
  const error = (name: FieldName) =>
    errors[name] ? (
      <p id={`${name}-erro`} className="mt-1.5 text-[0.9375rem] text-ruby">
        {errors[name]}
      </p>
    ) : null;
  const label = "mb-1.5 block font-medium text-ink";

  return (
    <>
      <PageTop title="Contato">
        Descreva o assunto de forma breve. Um advogado da área responsável fará o primeiro retorno.
      </PageTop>
      <div className="wrap grid gap-14 py-14 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-24">
        <div className="space-y-8 lg:order-none">
          <div>
            <h2 className="text-[1.375rem]">Antes de escrever</h2>
            <p className="mt-2 max-w-md">
              Não envie documentos ou informações sigilosas neste formulário. Se houver prazo em curso, mencione a data
              na mensagem.
            </p>
          </div>
        </div>
        <form onSubmit={onSubmit} noValidate className="max-w-2xl space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="nome" className={label}>
                Nome
              </label>
              <input {...props("nome")} autoComplete="name" className="field" />
              {error("nome")}
            </div>
            <div>
              <label htmlFor="email" className={label}>
                E-mail
              </label>
              <input {...props("email")} type="email" autoComplete="email" className="field" />
              {error("email")}
            </div>
          </div>
          <div>
            <label htmlFor="area" className={label}>
              Área
            </label>
            <select id="area" name="area" value={area} onChange={(event) => setArea(event.target.value)} className="field">
              <option value="">Não sei indicar</option>
              {areas.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="mensagem" className={label}>
              Mensagem
            </label>
            <textarea {...props("mensagem")} rows={6} className="field resize-y" />
            {error("mensagem")}
          </div>
          <button type="submit" className="btn w-full sm:w-auto">
            Enviar mensagem
          </button>
          <div role="status">
            {sent ? (
              <p className="bg-fog p-5 text-ink">
                Esta é uma demonstração: a mensagem não foi enviada. Em um site publicado, ela chegaria ao e-mail do
                escritório.
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </>
  );
}
