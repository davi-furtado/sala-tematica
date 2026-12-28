# Sala Temática

Conteúdo para a **Sala Temática** do **Curso Técnico em Informática**.

Feito por Davi Reis Furtado com o professor Everaldo Júnior para a XIV Mostra do Conhecimento do IFF Bom Jesus do Itabapoana, em 2026.

Site estático feito com [Astro](https://astro.build) e publicado no GitHub Pages.

## Como rodar

Requer Node.js 22.23.4 ou mais novo.

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # gera o site em dist/
npm run preview  # serve o que foi gerado
```

Cada push na `main` publica o site pelo workflow `.github/workflows/deploy-pages.yml`. Em *Settings → Pages*, a fonte precisa estar como **GitHub Actions**.

A descrição de cada atividade está em [`docs/atividades/`](docs/atividades/).
