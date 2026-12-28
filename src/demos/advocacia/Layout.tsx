import { useState, type ReactNode } from "react";
import { whatsappLink } from "../../data/site";
import { BASE, FIRM, PAGES, type PageKey } from "./data";

const HIRE = whatsappLink("Olá, Kauan! Vi o site conceito de advocacia no seu portfólio e quero conversar sobre um projeto.");

function Logo() {
  return (
    <a href={BASE} aria-label={`${FIRM} Advogados, página inicial`} className="block leading-none">
      <span className="block font-display text-[1.6rem] leading-none text-ruby">{FIRM}</span>
      <span className="mt-1.5 block text-[0.8125rem] leading-none text-body">Advogados</span>
    </a>
  );
}

export default function Layout({ page, children }: { page: PageKey; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const nav = PAGES.filter((item) => item.key !== "inicio");

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-3">
        Ir para o conteúdo
      </a>

      {/* Discreta, mas presente em todas as páginas: o escritório não existe. */}
      <aside aria-label="Sobre este projeto" className="on-dark bg-ink text-[0.8125rem] leading-5 text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 py-1">
          <p className="py-1.5">Projeto conceito. Escritório e equipe fictícios.</p>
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

      <header className="border-b border-line bg-white">
        <div className="wrap flex items-center justify-between gap-8 py-6 lg:py-7">
          <Logo />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((value) => !value)}
            className="min-h-11 px-1 font-medium text-ink lg:hidden"
          >
            {open ? "Fechar" : "Menu"}
          </button>
          <nav aria-label="Principal" className="hidden lg:block">
            <NavList page={page} items={nav} className="flex gap-10" />
          </nav>
        </div>
        {open ? (
          <nav id="menu" aria-label="Principal" className="wrap border-t border-line py-3 lg:hidden">
            <NavList page={page} items={nav} className="" />
          </nav>
        ) : null}
      </header>

      <main id="conteudo">{children}</main>

      <footer className="on-dark bg-ink text-[0.9375rem] text-white/75">
        <div className="wrap grid gap-10 py-14 md:grid-cols-[1.6fr_1fr]">
          <div>
            <p className="font-display text-2xl text-white">{FIRM} Advogados</p>
            <p className="mt-4 max-w-lg">
              O conteúdo deste site tem caráter informativo e não constitui parecer ou orientação para casos
              específicos.
            </p>
            <p className="mt-4">
              Design e desenvolvimento por{" "}
              <a href="/" className="text-white underline underline-offset-4">
                Kauan Santos
              </a>
            </p>
          </div>
          <nav aria-label="Rodapé">
            <ul>
              {nav.map((item) => (
                <li key={item.key}>
                  <a href={item.href} className="inline-block py-1 underline-offset-4 hover:text-white hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    </>
  );
}

function NavList({ page, items, className }: { page: PageKey; items: typeof PAGES; className: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.key}>
          <a
            href={item.href}
            aria-current={item.key === page ? "page" : undefined}
            className={`block py-2.5 text-base decoration-1 underline-offset-8 hover:text-ruby ${
              item.key === page ? "text-ruby underline" : "text-ink"
            }`}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function PageTop({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-fog">
      <div className="wrap grid gap-6 py-14 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <h1 className="title-page">{title}</h1>
        <p className="max-w-xl text-lg lg:pt-3">{children}</p>
      </div>
    </div>
  );
}
