# Sala Temática

Site com atividades interativas sobre computação, feito para a **Sala Temática** do **Curso Técnico em Informática**.

[Acesse o site](https://davi-furtado.github.io/sala-tematica/)

![Página inicial da Sala Temática, com a lista de atividades](docs/sala-tematica.png)

## Funcionalidades

- **Quanto cabe numa mídia?**: quantas fotos, músicas ou filmes cabem em um disquete, CD, DVD, pen drive, HD externo ou na nuvem.
- **Nome em binário**: como o computador representa números e texto em bits.
- **Cifra de César**: uma roda que gira para cifrar e decifrar mensagens.
- **Corrida de ordenação**: dois algoritmos de ordenação lado a lado, no mesmo conjunto embaralhado.
- **Pixels da sua foto**: uma foto vista como uma grade de números. A imagem não sai do navegador.
- **Quanto tempo pra quebrar sua senha?**: a força de uma senha de teste, que também não sai do navegador.
- **Quiz final**: 10 perguntas sorteadas sobre os temas das atividades.

A descrição de cada atividade está em [`docs/atividades/`](docs/atividades/).

## Tecnologias

- [Astro](https://astro.build)
- [Poppins](https://fontsource.org/fonts/poppins), distribuída pelo Fontsource

## Como executar

É necessário ter o [Node.js](https://nodejs.org/) 22.23.4 ou mais novo.

```bash
git clone https://github.com/davi-furtado/sala-tematica.git
cd sala-tematica
npm install
npm run dev      # servidor de desenvolvimento
```

Outros comandos:

```bash
npm run build    # gera o site em dist/
npm run preview  # serve o que foi gerado
```

## Publicação

Cada push na `main` publica o site no GitHub Pages pelo workflow `.github/workflows/deploy-pages.yml`. Em *Settings → Pages*, a fonte precisa estar como **GitHub Actions**.

## Autores

Feito por Davi Reis Furtado com o professor Everaldo Júnior para a XIV Mostra do Conhecimento do IFF Bom Jesus do Itabapoana, em 2026.

## Licença

Este projeto está disponível sob a licença MIT. Acesse o arquivo [LICENSE](LICENSE) para mais informações.
