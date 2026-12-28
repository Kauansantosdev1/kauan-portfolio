import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ButtonLink from "../components/ButtonLink";
import HeroPortrait from "../components/avatar/HeroPortrait";
import { WHATSAPP_GREETING, whatsappLink } from "../data/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-label="Apresentação"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink lg:min-h-[max(100svh,36rem)]"
    >
      {/* Luz ciano atrás do personagem */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_90vw_40svh_at_50%_34%,#0f6f86_0%,#0a3442_38%,#06151b_68%,#050505_100%)] lg:bg-[radial-gradient(ellipse_44vw_62svh_at_50%_62%,#0f6f86_0%,#0a3442_38%,#06151b_68%,#050505_100%)]"
      />

      {/* Personagem: no celular fica acima do texto; no desktop, no centro da tela */}
      <motion.div
        style={{ y: portraitY }}
        className="relative mt-[4.5rem] flex h-[min(44svh,104vw)] shrink-0 justify-center lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:h-[88%]"
      >
        <HeroPortrait className="relative h-full shrink-0" />
      </motion.div>

      {/* Emenda com o texto (celular) e com a próxima seção (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mt-28 h-28 shrink-0 bg-gradient-to-t from-ink to-transparent lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:h-[26%]"
      />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="pointer-events-none relative z-10 flex flex-1 bg-ink lg:items-center lg:bg-transparent"
      >
        <motion.div
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          className="container-page flex flex-col pb-12 lg:flex-row lg:items-center lg:justify-between lg:pb-0 lg:pt-16"
        >
          {/* "contents" no celular: nome, apresentação e botões viram uma única coluna, nessa ordem */}
          <div className="contents lg:block">
            <motion.h1
              variants={item}
              className="font-display text-[clamp(3rem,15vw,4.75rem)] font-extrabold leading-[0.92] tracking-tight text-white lg:text-[clamp(3.5rem,5.6vw,6rem)]"
            >
              Kauan <br />
              Santos
            </motion.h1>
            <motion.div variants={item} className="order-last mt-7 flex flex-wrap gap-3 lg:max-w-[14rem] lg:flex-col">
              <ButtonLink
                href="#projetos"
                className="pointer-events-auto"
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Ver meu trabalho
              </ButtonLink>
              <ButtonLink
                href={whatsappLink(WHATSAPP_GREETING)}
                external
                variant="ghost"
                className="pointer-events-auto"
                ariaLabel="Falar comigo pelo WhatsApp (abre em nova aba)"
              >
                Falar comigo
              </ButtonLink>
            </motion.div>
          </div>

          <motion.div variants={item} className="mt-3 lg:mt-0 lg:w-[clamp(15rem,23vw,21rem)]">
            <p className="font-display text-[clamp(1.75rem,8.4vw,2.6rem)] font-extrabold leading-none tracking-tight text-accent lg:text-[clamp(2rem,3.1vw,3.4rem)]">
              Desenvolvedor web
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/80 lg:text-lg">
              Crio sites modernos para empresas e profissionais, do design ao código.
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
