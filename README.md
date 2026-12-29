<div align="center">

# Sala Temática

_Atividades interativas sobre computação._

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green?style=for-the-badge)](LICENSE)

🇧🇷 Português | [🇺🇸 English](en.md)

[Acessar o site](https://davi-furtado.github.io/sala-tematica/)

</div>

## Sobre

Site com atividades interativas sobre computação, feito para a **Sala Temática** do **Curso Técnico em Informática**.

![Página inicial da Sala Temática, com a lista de atividades](docs/sala-tematica.png)

Feito por Davi Reis Furtado com o professor Everaldo Júnior para a XIV Mostra do Conhecimento do IFF Bom Jesus do Itabapoana, em 2026.

## Funcionalidades

- **Quanto cabe numa mídia?**: quantas fotos, músicas ou filmes cabem em um disquete, CD, DVD, pen drive, HD externo ou na nuvem.
- **Nome em binário**: como o computador representa números e texto em bits.
- **Cifra de César**: uma roda que gira para cifrar e decifrar mensagens.
- **Corrida de ordenação**: dois algoritmos de ordenação lado a lado, no mesmo conjunto embaralhado.
- **Pixels da sua foto**: uma foto vista como uma grade de números. A imagem não sai do navegador.
- **Quanto tempo pra quebrar sua senha?**: a força de uma senha de teste, que também não sai do navegador.
- **Quiz final**: 10 perguntas sorteadas sobre os temas das atividades.

A descrição de cada atividade está em [`docs/atividades/`](docs/atividades/).

## Instalação

### Requisitos

- [Node.js](https://nodejs.org/) 22.23.4 ou mais novo

### Passo a passo

```bash
git clone https://github.com/davi-furtado/sala-tematica.git
cd sala-tematica
npm install
```

### Com Docker

Em vez dos passos acima, com o [Docker](https://docs.docker.com/get-started/get-docker/) instalado, rode na pasta do projeto:

```bash
docker build -t sala-tematica .
docker run --rm -p 8080:8080 sala-tematica
```

Abra `http://localhost:8080/sala-tematica/`.

## Como usar

[Acesse o site](https://davi-furtado.github.io/sala-tematica/) e toque num card para abrir a atividade. Para abrir no seu computador:

```bash
npm run dev      # servidor de desenvolvimento
```

## Desenvolvimento

### Tecnologias

- [Astro](https://astro.build)
- [Poppins](https://fontsource.org/fonts/poppins), distribuída pelo Fontsource

### Outros comandos

```bash
npm run build    # gera o site em dist/
npm run preview  # serve o que foi gerado
```

### Publicação

Cada push na `main` publica o site no GitHub Pages pelo workflow `.github/workflows/deploy-pages.yml`. Em *Settings → Pages*, a fonte precisa estar como **GitHub Actions**.

## Histórico de versões

Ainda não há versões publicadas. Todas as mudanças estão no [histórico de commits](https://github.com/davi-furtado/sala-tematica/commits/main).

## Como contribuir

Encontrou um erro ou tem uma ideia? Abra uma [issue](https://github.com/davi-furtado/sala-tematica/issues). Para enviar uma mudança:

1. Faça um [fork](https://github.com/davi-furtado/sala-tematica/fork) do repositório.
2. Crie um branch: `git checkout -b minha-mudanca`.
3. Faça o commit: `git commit -m "Descreva a mudança"`.
4. Envie o branch: `git push origin minha-mudanca`.
5. Abra um pull request.

## Autores

- [Davi Reis Furtado](https://github.com/davi-furtado)
- Prof. Everaldo Júnior

## Licença

Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).
