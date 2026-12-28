export const SITE = {
  name: "Kauan Santos",
  tagline: "Criação de sites • Landing pages • Portfólios",
  email: "kauansantosdevl@gmail.com",
  instagram: {
    handle: "@kauanzinps",
    url: "https://instagram.com/kauanzinps",
  },
  whatsapp: {
    display: "(19) 99677-4656",
    number: "5519996774656",
    url: "https://wa.me/5519996774656",
  },
} as const;

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
] as const;

/** Mensagem que já vem escrita quando alguém clica para falar no WhatsApp. */
export const WHATSAPP_GREETING = "Olá, Kauan! Vi seu portfólio e quero conversar sobre um site.";

/** Monta o link do WhatsApp com uma mensagem já preenchida. */
export function whatsappLink(message: string): string {
  return `${SITE.whatsapp.url}?text=${encodeURIComponent(message)}`;
}
