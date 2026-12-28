import type { ReactNode } from "react";
import { whatsappLink } from "../../data/site";
import { BASE, PAGES, type PageKey } from "./data";

const WANT_ONE = whatsappLink("Olá, Kauan! Vi o site conceito Advocacia Premium e quero um site parecido.");

export default function Layout({ page, children }: { page: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-white focus:p-3">
        Ir para o conteúdo
      </a>

      {/* Deixa claro, em todas as páginas, que o escritório não existe. */}
      <aside aria-label="Sobre esta demonstração" className="bg-manila-light text-sm">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-1">
          <p className="py-2">Projeto conceito de Kauan Santos. Este escritório é fictício.</p>
          <p className="flex gap-6 font-semibold">
            <a href="/#projetos" className="py-2 underline underline-offset-4 hover:no-underline">
              Voltar ao portfólio
            </a>
            <a
              href={WANT_ONE}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 underline underline-offset-4 hover:no-underline"
            >
              Quero um site assim
            </a>
          </p>
        </div>
      </aside>

      <header className="on-dark bg-navy text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-5">
          <a href={BASE} className="font-display text-2xl font-semibold">
            Advocacia Premium
          </a>
          <nav aria-label="Principal" className="w-full sm:w-auto">
            <ul className="flex justify-between sm:gap-8">
              {PAGES.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    aria-current={item.key === page ? "page" : undefined}
                    className={`inline-block border-b-2 py-2.5 transition-colors hover:text-manila-light ${
                      item.key === page ? "border-manila text-white" : "border-transparent text-white/80"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="conteudo">{children}</main>

      <footer className="on-dark bg-navy text-white">
        <div className="wrap grid gap-8 py-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="font-display text-xl font-semibold">Advocacia Premium</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
              As informações deste site são gerais e servem de exemplo. Elas não substituem a orientação de um
              advogado.
            </p>
          </div>
          <p className="text-sm leading-relaxed text-white/75 md:text-right">
            Design e desenvolvimento:{" "}
            <a href="/" className="font-semibold text-manila-light underline underline-offset-4">
              Kauan Santos
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}

/** Topo das páginas internas. */
export function PageTop({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-navy pb-14 pt-10 text-white sm:pb-20 sm:pt-14">
      <div className="wrap">
        <h1 className="max-w-3xl text-4xl leading-[1.08] sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{children}</p>
      </div>
    </div>
  );
}
