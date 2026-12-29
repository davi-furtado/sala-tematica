import { defineConfig } from 'astro/config'
import roteador404 from './integracoes/roteador-404.mjs'

// O GitHub Pages serve o site em /sala-tematica/. No npm run dev ele fica na raiz.
const emBuild = !process.argv.includes('dev')

export default defineConfig({
  site: 'https://davi-furtado.github.io',
  base: emBuild ? '/sala-tematica' : '/',
  // host: true = 0.0.0.0, para abrir no celular pelo IP do PC
  server: { port: 80, host: true },
  integrations: [roteador404()]
})
