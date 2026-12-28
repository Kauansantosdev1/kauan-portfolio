# Kauan Santos — Portfólio

React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # confere tipos e gera a versão final em /dist
npm run preview  # testa a versão final
```

## Onde editar
- Contatos e links: `src/data/site.ts`
- Projetos: `src/data/projects.ts`. Hoje são 3 projetos conceito: o Quintela Vasques Advogados é um site navegável (`src/demos/advocacia/`, páginas em `projetos/advocacia-premium/`) e os outros dois usam mockups desenhados em código (`src/components/mockups/`). Para usar uma screenshot real, adicione `image`; para um site publicado, adicione `url` (o botão "Ver projeto" passa a abrir o link). Com a lista vazia, a seção mostra "Novos projetos estão chegando".
- Personagem 3D do topo: `src/components/avatar/`. `kauan-malha.bin` é o modelo (com os óculos), `kauan-textura.webp` as cores e `kauan.webp` a imagem parada que aparece antes de o 3D carregar.
- Mensagem pronta do WhatsApp: `WHATSAPP_GREETING` em `src/data/site.ts`
- Trocou de domínio? Atualize o endereço em `index.html`, `public/robots.txt`, `public/sitemap.xml` e nas páginas de `projetos/`.

O `npm run build` também grava o conteúdo da página em `dist/index.html` (`scripts/prerender.mjs`), para o Google e os visitantes receberem o texto sem esperar o JavaScript.

## Fotos do Quintela Vasques Advogados
Fotos do Unsplash (licença gratuita, uso comercial permitido), em `src/demos/advocacia/img/`:
- `fachada.jpg`: photo-1479839672679-a46483c0e7c8
- `interior.jpg`: photo-1497366754035-f200968a6e72
- `sala.jpg`: photo-1497366811353-6870744d04b2
