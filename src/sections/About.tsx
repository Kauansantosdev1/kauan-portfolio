import { MessageCircle, Rocket, Smartphone } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import SpotlightCard from "../components/SpotlightCard";
import portrait from "../components/avatar/kauan-lado.webp";

const paragraphs = [
  "Sou Kauan Santos, desenvolvedor web. Crio sites para empresas e profissionais que querem melhorar sua presença na internet.",
  "Você fala direto comigo, da primeira conversa até o site no ar.",
  "Estou no início da minha carreira em tecnologia e sigo estudando para entregar projetos cada vez melhores.",
];

export default function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="section-pad relative">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <Reveal>
            <SectionHeading id="sobre-titulo" title="Quem está por trás dos projetos?" />
          </Reveal>
          <div className="mt-8 max-w-xl space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {paragraphs.map((text, index) => (
              <Reveal key={text} delay={index * 0.08}>
                <p className={index === 0 ? "text-white" : undefined}>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Reveal className="col-span-2">
            <div className="relative h-56 overflow-hidden [overflow:clip] rounded-2xl border border-white/10 bg-[radial-gradient(ellipse_55%_90%_at_72%_60%,#0f6f86,#0a3442_45%,#06151b_80%)] sm:h-72">
              <img
                src={portrait}
                alt=""
                width={1000}
                height={900}
                loading="lazy"
                decoding="async"
                className="absolute -bottom-6 -right-24 h-[112%] min-[380px]:-right-10 w-auto max-w-none sm:right-0"
              />
              <p className="absolute bottom-5 left-5 max-w-[9ch] font-display text-2xl font-semibold leading-tight sm:bottom-7 sm:left-7 sm:text-4xl">
                Evoluindo a cada projeto.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <SpotlightCard className="h-full p-5 sm:p-6">
              <MessageCircle className="h-6 w-6 text-accent" aria-hidden="true" />
              <h3 className="mt-4 font-display text-lg font-semibold">Contato direto</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Você conversa com quem cria o seu site.
              </p>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.16}>
            <SpotlightCard className="h-full p-5 sm:p-6">
              <Smartphone className="h-6 w-6 text-accent" aria-hidden="true" />
              <h3 className="mt-4 font-display text-lg font-semibold">Em qualquer tela</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Páginas pensadas para celular e computador.
              </p>
            </SpotlightCard>
          </Reveal>

          <Reveal className="col-span-2" delay={0.24}>
            <SpotlightCard className="p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <Rocket className="mt-0.5 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-semibold">Aberto a novos projetos</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Tem uma ideia ou precisa de um site? Me conte o que você precisa.
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
