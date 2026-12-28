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
- Projetos: `src/data/projects.ts`. São 3 sites navegáveis deste repositório, com o código em `src/demos/` e as páginas em `projetos/`: Quintela Vasques Advogados (`advocacia`), FiveM Optimizer (`fivem`) e Varandal Marcenaria (`marcenaria`). Cada projeto precisa de `image` (capa 1600×1000 em `public/projetos/`). Com a lista vazia, a seção mostra "Novos projetos estão chegando".
- Personagem 3D do topo: `src/components/avatar/`. `kauan-malha.bin` é o modelo (com os óculos), `kauan-textura.webp` as cores e `kauan.webp` a imagem parada que aparece antes de o 3D carregar. `kauan-lado.webp` é a imagem da seção Sobre.
- Mensagem pronta do WhatsApp: `WHATSAPP_GREETING` em `src/data/site.ts`
- Trocou de domínio? Atualize o endereço em `index.html`, `public/robots.txt`, `public/sitemap.xml` e nas páginas de `projetos/`.

O `npm run build` também grava o conteúdo da página em `dist/index.html` (`scripts/prerender.mjs`), para o Google e os visitantes receberem o texto sem esperar o JavaScript.

## Fotos do Quintela Vasques Advogados
Fotos do Unsplash (licença gratuita, uso comercial permitido), em `src/demos/advocacia/img/`:
- `fachada.jpg`: photo-1479839672679-a46483c0e7c8
- `interior.jpg`: photo-1497366754035-f200968a6e72
- `sala.jpg`: photo-1497366811353-6870744d04b2

## Fotos da Varandal Marcenaria
Fotos do Unsplash (licença gratuita, uso comercial permitido), em `src/demos/marcenaria/img/`. Endereço original: `images.unsplash.com/photo-<código>`.
- `cozinha.jpg`: 1600585152220-90363fe7e115
- `cristaleira.jpg`: 1622372738946-62e02505feb3
- `sala.jpg`: 1600607687939-ce8a6c25118c
- `banheiro.jpg`: 1595515106969-1ce29566ff1c

O FiveM Optimizer não usa fotos: a rua é desenhada em código (`src/demos/fivem/Scene.tsx`).
