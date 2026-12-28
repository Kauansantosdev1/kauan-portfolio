import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const demo = 'projetos/advocacia-premium'

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    rollupOptions: {
      // Cada página HTML do site: o portfólio e as demonstrações navegáveis.
      input: [
        'index.html',
        `${demo}/index.html`,
        `${demo}/areas/index.html`,
        `${demo}/escritorio/index.html`,
        `${demo}/publicacoes/index.html`,
        `${demo}/contato/index.html`,
        'projetos/varandal-marcenaria/index.html',
        'projetos/fivem-optimizer/index.html',
      ],
    },
  },
})
