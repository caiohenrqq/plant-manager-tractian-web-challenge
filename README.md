<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->
<a id="readme-top"></a>

<!-- PROJECT SHIELDS -->
[![Next.js][next-shield]][next-url]
[![React][react-shield]][react-url]
[![TypeScript][typescript-shield]][typescript-url]
[![Tailwind CSS][tailwind-shield]][tailwind-url]
[![Biome][biome-shield]][biome-url]
[![Vercel][vercel-shield]][vercel-url]

<!-- PROJECT LOGO -->
<br />
<div align="center">
	<h3 align="center">Plant Manager - Tractian Web Challenge</h3>
	<p align="center">
		Technical challenge project for Tractian focused on the Plant Manager experience.
		<br />
		<a href="https://plant-manager-tractian-web-challeng.vercel.app/en/who-we-serve/plant-manager"><strong>Live Demo</strong></a>
	</p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
	<summary>Table of Contents</summary>
	<ol>
		<li>
			<a href="#about-the-project">About The Project</a>
			<ul>
				<li><a href="#built-with">Built With</a></li>
			</ul>
		</li>
		<li>
			<a href="#getting-started">Getting Started</a>
			<ul>
				<li><a href="#prerequisites">Prerequisites</a></li>
				<li><a href="#installation">Installation</a></li>
			</ul>
		</li>
		<li><a href="#usage">Usage</a></li>
		<li><a href="#license">License</a></li>
	</ol>
</details>

<!-- ABOUT THE PROJECT -->
## About The Project

<img width="1711" height="1016" alt="{18E7077B-2CB2-468C-B6D8-EE5814B9F40D}" src="https://github.com/user-attachments/assets/50d88bcf-c5b4-4d71-8b94-4bafdbe7f7cf" />

This repository contains a localized marketing experience for Tractian’s Plant Manager audience. It is a technical challenge project and is not intended for reuse.

Live URL: https://plant-manager-tractian-web-challeng.vercel.app/en/who-we-serve/plant-manager

Key areas:
- Localized content for English, Spanish, and Portuguese via dictionaries
- Marketing sections organized by feature modules
- Responsive navigation with desktop and mobile menus

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
    - [tailwind-merge](https://github.com/dcastil/tailwind-merge) for safe class merging
    - [tailwind-variants](https://www.tailwind-variants.org/) for reusable, typed variants
- [Biome](https://biomejs.dev/)
- [@headlessui/react](https://headlessui.com/react) & [react-international-phone](https://www.npmjs.com/package/react-international-phone) on the demo form.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->
## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- pnpm (recommended)

Install pnpm if needed:

```sh
npm install -g pnpm
```

### Installation

1. Install dependencies
	 ```sh
	 pnpm install
	 ```
2. Start the dev server
	 ```sh
	 pnpm dev
	 ```
3. Open http://localhost:3000

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- USAGE EXAMPLES -->
## Usage

Common scripts:

```sh
pnpm dev        # start development server
pnpm build      # build for production
pnpm start      # start production server
pnpm lint       # run Biome checks
pnpm format     # format code with Biome
```

Project structure:

```text
.
├── public/                      # Static assets (images, icons, fonts)
├── src/
│   ├── app/
│   │   ├── (marketing)/         # Marketing-only routes and sections (landing, feature blocks, CTAs)
│   │   └── [lang]/              # Locale segment for language-aware routes (en, es, pt)
│   ├── components/              # Reusable UI building blocks
│   │   └── icons/               # SVG/icon components
│   ├── lib/                     # Shared utilities and helpers
│   └── dictionaries/            # Localization dictionaries by locale
└── README.md
```


<p align="right">(<a href="#readme-top">back to top</a>)</p>


<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- LICENSE -->
## License

This project is a technical challenge for Tractian and is not licensed for reuse or redistribution. Do not copy this code.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
[next-shield]: https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[next-url]: https://nextjs.org/
[react-shield]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[react-url]: https://react.dev/
[typescript-shield]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[typescript-url]: https://www.typescriptlang.org/
[tailwind-shield]: https://img.shields.io/badge/Tailwind%20CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8
[tailwind-url]: https://tailwindcss.com/
[biome-shield]: https://img.shields.io/badge/Biome-60A5FA?style=for-the-badge&logo=biome&logoColor=white
[biome-url]: https://biomejs.dev/
[vercel-shield]: https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white
[vercel-url]: https://vercel.com/
