<div align="center">

# Sala Temática

_Interactive activities about computing._

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
[![License MIT](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)](LICENSE)

[🇧🇷 Português](README.md) | 🇺🇸 English

[Visit the site](https://davi-furtado.github.io/sala-tematica/)

</div>

## About

A website with interactive activities about computing, made for the **Sala Temática** (themed room) of the **technical course in Information Technology**. The content is in Portuguese.

![Sala Temática home page, with the list of activities](docs/sala-tematica.png)

Made by Davi Reis Furtado with professor Everaldo Júnior for the 14th Mostra do Conhecimento at IFF Bom Jesus do Itabapoana, in 2026.

## Features

- **How much fits on a storage device?**: how many photos, songs or movies fit on a floppy disk, CD, DVD, USB drive, external hard drive or in the cloud.
- **Name in binary**: how a computer represents numbers and text in bits.
- **Caesar cipher**: a wheel that turns to encrypt and decrypt messages.
- **Sorting race**: two sorting algorithms side by side, on the same shuffled set.
- **Pixels of your photo**: a photo seen as a grid of numbers. The image never leaves the browser.
- **How long to crack your password?**: the strength of a test password, which also never leaves the browser.
- **Final quiz**: 10 random questions about the activities.

Each activity is described in [`docs/atividades/`](docs/atividades/) (in Portuguese).

## Installation

### Requirements

- [Node.js](https://nodejs.org/) 22.23.4 or later

### Steps

```bash
git clone https://github.com/davi-furtado/sala-tematica.git
cd sala-tematica
npm install
```

### With Docker

Instead of the steps above, with [Docker](https://docs.docker.com/get-started/get-docker/) installed, run this in the project folder:

```bash
docker build -t sala-tematica .
docker run --rm -p 80:8080 sala-tematica
```

Open `http://localhost/sala-tematica/`. If port 80 is busy, replace `80:8080` with `8080:8080` and open port 8080.

## Usage

[Visit the site](https://davi-furtado.github.io/sala-tematica/) and tap a card to open the activity. To open it on your computer:

```bash
npm run dev      # development server
```

Open `http://localhost`, or `http://PC-IP` on a phone on the same network. The server uses port 80; if it is busy or blocked, run `npm run dev -- --port 4321`.

## Development

### Technologies

- [Astro](https://astro.build)
- [Poppins](https://fontsource.org/fonts/poppins), distributed by Fontsource

### Other commands

```bash
npm run build    # generates the site in dist/
npm run preview  # serves the generated site
```

### Publishing

Every push to `main` publishes the site to GitHub Pages through the `.github/workflows/deploy-pages.yml` workflow. In *Settings → Pages*, the source must be **GitHub Actions**.

### Structure

Generated with [PyleTree](https://github.com/davi-furtado/pyletree) (`pyletree -git -d -n`); the comments were added by hand:

```text
sala-tematica/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml  # publishes to GitHub Pages
├── docs/
│   ├── atividades/           # explanation of each activity
│   │   ├── armazenamento.md
│   │   ├── binario.md
│   │   ├── cesar.md
│   │   ├── ordenacao.md
│   │   ├── pixels.md
│   │   ├── quiz.md
│   │   └── senha.md
│   └── sala-tematica.png
├── integracoes/
│   └── roteador-404.mjs      # local server with clean URLs and 404
├── src/
│   ├── assets/
│   │   ├── icons/
│   │   │   ├── apple-touch-icon.png
│   │   │   └── favicon-32.png
│   │   └── logo-iff.png
│   ├── data/
│   │   └── questoes.json     # quiz questions
│   ├── layouts/
│   │   └── Layout.astro      # structure shared by the pages
│   ├── pages/                # one page per activity
│   │   ├── hardware/
│   │   │   ├── armazenamento/
│   │   │   │   └── index.astro
│   │   │   ├── binario/
│   │   │   │   └── index.astro
│   │   │   └── pixels/
│   │   │       └── index.astro
│   │   ├── logica/
│   │   │   └── ordenacao/
│   │   │       └── index.astro
│   │   ├── quiz/
│   │   │   └── index.astro
│   │   ├── seguranca/
│   │   │   ├── cesar/
│   │   │   │   └── index.astro
│   │   │   └── senha/
│   │   │       └── index.astro
│   │   └── index.astro
│   ├── scripts/              # one script per activity
│   │   ├── armazenamento.js
│   │   ├── binario.js
│   │   ├── cesar.js
│   │   ├── ordenacao.js
│   │   ├── pixels.js
│   │   ├── quiz.js
│   │   └── senha.js
│   └── styles/               # theme and styles of each activity
│       ├── armazenamento.css
│       ├── binario.css
│       ├── cesar.css
│       ├── hub.css           # home page
│       ├── ordenacao.css
│       ├── pixels.css
│       ├── quiz.css
│       ├── senha.css
│       └── theme.css
├── .dockerignore
├── .editorconfig
├── .gitattributes
├── .gitignore
├── astro.config.mjs          # Astro settings
├── Dockerfile                # Docker image
├── en.md
├── LICENSE
├── nginx.conf                # server of the Docker image
├── package-lock.json
├── package.json
└── README.md                 # this README in Portuguese
```

## Release history

There are no published releases yet. Every change is in the [commit history](https://github.com/davi-furtado/sala-tematica/commits/main).

## Contributing

Found a bug or have an idea? Open an [issue](https://github.com/davi-furtado/sala-tematica/issues). To send a change:

1. [Fork](https://github.com/davi-furtado/sala-tematica/fork) the repository.
2. Create a branch: `git checkout -b my-change`.
3. Commit your change: `git commit -m "Describe the change"`.
4. Push the branch: `git push origin my-change`.
5. Open a pull request.

## Authors

- [Davi Reis Furtado](https://github.com/davi-furtado)
- Prof. Everaldo Júnior

## License

Distributed under the MIT license. See the [LICENSE](LICENSE) file.
