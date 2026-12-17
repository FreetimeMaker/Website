# Freetime Maker · Portfolio

The source code for my personal portfolio at **[free-time.me](https://free-time.me)** — a showcase of my web and Android applications, open-source work, and development interests.

[Website](https://free-time.me) · [GitHub](https://github.com/FreetimeMaker) · [Contact](mailto:FreetimeMaker@proton.me)

## Overview

The portfolio brings together selected projects, the languages and tools I work with, and links to my wider ecosystem of apps and resources.

- **Selected projects** — application previews, concise descriptions, and links to the source code.
- **Downloads & Stores** — a server-rendered collection with local preview artwork and download links for GX.store, Modrinth, and CurseForge. All entries are visible; cross-listed projects share one card, while Java mods and Bedrock add-ons stay separate.
- **About** — my approach to development and the technologies I use.
- **Resources** — access to Luma Store, my F-Droid repository, blog, documentation, and dashboard.
- **Contact** — direct links to email and GitHub.

The site uses a Material 3 Expressive-inspired design with tonal surfaces, rounded cards, pill-shaped controls, and subtle shape transitions. It features a responsive layout, light and dark themes, keyboard focus indicators, a skip-to-content link, and reduced-motion support. Search metadata, structured person data, a sitemap, and robots directives are included.

## Featured projects

- **[GeoWeather](https://github.com/FreetimeMaker/GeoWeather)** — a weather application with location search and a companion web experience.
- **[SuperSMP Companion](https://github.com/FreetimeMaker/SuperSMP-Companion-App)** — an Android companion for exploring community shops and maps.
- **[Luma Store](https://github.com/FreetimeMaker/Luma-Store-Android)** — an Android app store for discovering and managing applications from supported sources.
- **[Dualist](https://github.com/FreetimeMaker/Dualist)** — a task management application for organizing everyday work.

## Technology

- **Next.js 16** with the App Router
- **React 19** and **TypeScript**
- **Tailwind CSS 4** and custom CSS
- **ESLint** with the Next.js configuration
- **GitHub Actions** for the Pages deployment workflow

Exact dependency versions are tracked in `package.json` and `package-lock.json`.

### TypeScript tooling compatibility

TypeScript 7 remains available as the native `tsc` compiler through the
`@typescript/native` npm alias. The `typescript` package name points to
`@typescript/typescript6`, which provides the TypeScript 6 compiler API required
by `typescript-eslint` and other API-based tools. This follows Microsoft's
[side-by-side installation guidance](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/#running-side-by-side-with-typescript-6-0)
and avoids downgrading the native compiler or disabling lint rules. Tools that
import `typescript`, including Next.js's API-based type check, use the
compatibility API; `npx tsc` uses TypeScript 7.

Keep both aliases until the lint tooling supports the native TypeScript API.
To check the native compiler directly, run:

```sh
npx tsc --noEmit
```

## Getting started

### Prerequisites

Install Node.js and npm. The repository's GitHub Actions workflow uses **Node.js 26**; use the same major version for consistency with CI.

### Local development

From the repository root, install the locked dependencies and start the development server:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Changes to the application files are reflected automatically during development.

### Production build

```sh
npm run build
npm run start
```

`npm run build` creates the production build. `npm run start` serves it locally using the Next.js server.

### Linting

```sh
npm run lint
```

## Updating the portfolio

- **Projects and links:** edit `app/projects.tsx`. The `projects` array contains every featured app and store publication; `technologies` and `links` define the supporting collections. Edit `app/page.tsx` for section layout and introductory text.
- **Visual design:** edit `app/globals.css`. The `--md-sys-color-*` tokens in `:root` and `html.dark` define paired container and content colors for each theme. Shape and motion tokens control card radii and transition easing.
- **Images:** add assets to `public/images/` and reference them with `/images/your-file.png`.
- **Metadata and branding:** update `app/layout.tsx` and the page metadata in `app/page.tsx`.
- **Domain changes:** review `CNAME`, metadata URLs, structured data, `app/sitemap.ts`, and `app/robots.ts` together.

### Download catalog

All project entries are maintained **manually in `app/projects.tsx`**. There
is no JSON catalog, import script, or synchronization step. The shared
`projects` array holds four app projects and 48 store projects, with TypeScript
checking the fields for each kind of entry:

- Set `kind: 'app'` for a featured application. Include its source URL,
  screenshot, technology stack, and card color.
- Set `kind: 'store'` for a downloadable mod or modpack. Include its local image,
  category, description, features, installation note, and `downloads` links.
- Add multiple `downloads` entries when the same project is available on
  Modrinth and CurseForge. Keep separate Java mods and Bedrock add-ons as
  separate projects, even when their names match.
- Give each entry a unique `id`. Organize icons under `public/images/icons/`:
  `techstack/` for language and tool logos, `operagx/` for Opera GX mods,
  `modrinth/` for Modrinth projects, `apps/` for application icons, and
  `curseforge/` for CurseForge projects. The portfolio's `logo.png` remains
  directly in the icons directory. Use local URLs such as
  `/images/icons/operagx/freetime-makers-spider-gwen-mod.png` and
  `imageStyle: 'icon'` for store project icons.

`appProjects` and `storeProjects` are derived from the shared list for the two
page sections. Download cards are rendered directly in `app/page.tsx`, without
a separate catalog component, client-side search, or store filters.
Browsing the portfolio does not contact the store APIs or external image hosts.

The store collection includes 30 Opera GX mods and 18 individually verified
Minecraft projects, with two Modrinth/CurseForge cross-listings. CurseForge's
member page was Cloudflare-blocked during research, so its 18 projects are a
verified minimum, not a proven account-wide total. Add further confirmed
listings directly to `app/projects.tsx`. PleiadesMC Pack is intentionally
excluded. Store descriptions are not independent testing of every mod.

## Deployment

The workflow in `.github/workflows/nextjs.yml` runs on pushes to `main` and can also be triggered manually. It configures GitHub Pages, installs dependencies, builds the site, and uploads the `out/` directory for deployment.

GitHub Pages requires a **static export**. The workflow uses `actions/configure-pages` with Next.js support to configure the Pages build. The local `next.config.ts` does not explicitly enable `output: "export"`, so a normal local build is intended for `npm run start` rather than producing `out/`.

If you change the hosting setup, ensure the Next.js output mode matches the deployment target. A server build needs a Next.js-compatible host; Pages needs exported static files.

## Contact

Questions about a project or interested in collaborating?

- **Email:** [FreetimeMaker@proton.me](mailto:FreetimeMaker@proton.me)
- **GitHub:** [@FreetimeMaker](https://github.com/FreetimeMaker)
- **Support:** [donation.free-time.me](https://donation.free-time.me)

## License

Licensed under the **GNU General Public License v3.0 only** (`GPL-3.0-only`). See [LICENSE](LICENSE) for the full terms.
