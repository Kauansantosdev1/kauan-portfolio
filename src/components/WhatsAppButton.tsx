import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_GREETING, whatsappLink } from "../data/site";

/**
 * Botão fixo de WhatsApp, só no celular e tablet.
 * Aparece depois do Hero (que já tem "Falar comigo") e some no Contato, para não cobrir o formulário.
 */
export default function WhatsAppButton() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const contact = document.getElementById("contato");
      const pastHero = window.scrollY > window.innerHeight * 0.7;
      const beforeContact = !contact || contact.getBoundingClientRect().top > window.innerHeight * 0.85;
      setVisible(pastHero && beforeContact);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          href={whatsappLink(WHATSAPP_GREETING)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar comigo pelo WhatsApp (abre em nova aba)"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-accent text-ink shadow-[0_8px_30px_-6px_rgba(0,0,0,0.8)] lg:hidden"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
