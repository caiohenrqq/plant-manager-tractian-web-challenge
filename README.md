<div align="center">

# Plant Manager page: Tractian web challenge

**A rebuild of Tractian's "Who we serve: Plant Manager" marketing page, in English, Spanish and Portuguese.**

A technical challenge for Tractian, built with Next.js 16, React 19 and Tailwind CSS 4.

[![demo](https://img.shields.io/website?url=https%3A%2F%2Fplant-manager-tractian-web-challeng.vercel.app%2Fen%2Fwho-we-serve%2Fplant-manager&label=demo)](https://plant-manager-tractian-web-challeng.vercel.app/en/who-we-serve/plant-manager)
[![next.js](https://img.shields.io/badge/next.js-16-000000)](https://nextjs.org/)
[![typescript](https://img.shields.io/badge/typescript-5-3178c6)](https://www.typescriptlang.org/)
[![tailwind](https://img.shields.io/badge/tailwind-4-38bdf8)](https://tailwindcss.com/)
[![license](https://img.shields.io/badge/license-not%20for%20reuse-lightgrey)](#license)

<img src="https://github.com/user-attachments/assets/50d88bcf-c5b4-4d71-8b94-4bafdbe7f7cf" alt="The Plant Manager page hero, with the navigation bar and the demo request button" width="900">

</div>

## Why

The challenge was to build Tractian's marketing page for plant managers: every section, the responsive navigation and the demo request form, in three languages, each at its own localized URL.

## Features

- **Three languages:** English, Spanish and Portuguese content comes from JSON dictionaries, one set per locale, and a language selector switches between them.
- **Localized URLs:** Portuguese lives at `/solucoes-para-gerentes-industriais`, while English and Spanish use `/<lang>/who-we-serve/plant-manager`.
- **Every section:** hero, why plant managers choose Tractian, results, rollout steps, testimonials, FAQ and footer.
- **Responsive navigation:** a desktop menu and a separate mobile menu.
- **Demo request form:** a modal with a searchable select and an international phone input.
- **Per-locale metadata:** titles and descriptions are generated for each language.

## Requirements

- Node.js 20.9 or newer (Next.js 16's minimum)
- pnpm

## Quick start

```sh
git clone https://github.com/caiohenrqq/plant-manager-tractian-web-challenge.git
cd plant-manager-tractian-web-challenge
pnpm install
pnpm dev        # http://localhost:3000/en/who-we-serve/plant-manager
```

## Usage

| Command | What it does |
|---|---|
| `pnpm dev` | Starts the dev server |
| `pnpm build` | Builds for production |
| `pnpm start` | Serves the production build |
| `pnpm lint` | Runs Biome checks |
| `pnpm format` | Formats the code with Biome |

## How it works

```text
src/
├── app/[lang]/(marketing)/who-we-serve/plant-manager/
│   ├── page.tsx       composes the page from its sections
│   └── sections/      hero, testimonials, faq, … one file each
├── components/        Navbar, LanguageSelector, DemoRequestModal, SearchableSelect, icons
├── dictionaries/      en/, es/, pt/: navbar, footer and page copy as JSON
├── lib/               i18n.ts (locales and paths), dictionary.ts, seo.ts
└── proxy.ts           maps the Portuguese URL to the [lang] route
```

- **One route, three languages:** the `[lang]` segment picks the dictionary, so every section is written once and reads its copy from JSON.
- **Rewrites, not redirects:** `src/proxy.ts` rewrites the Portuguese URL onto the shared route, so the address bar keeps the Portuguese path.
- **Typed variants:** components use `tailwind-variants` for their styles and `tailwind-merge` to combine classes safely.

## License

This is a technical challenge for Tractian, and it reproduces their content and brand. The code is not licensed for reuse or redistribution.
