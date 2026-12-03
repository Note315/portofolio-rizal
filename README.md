# Miftakhul Rizal Muharomi — Portfolio

Personal portfolio for Miftakhul Rizal Muharomi, Digital Marketing Project Manager at Top4 Marketing.

## Development

Requirements: Node.js 22.12.0 or newer.

```sh
npm install
npm run dev
```

The local development server runs at `http://localhost:4321`.

## Build

```sh
npm run build
npm run preview
```

Astro writes the production site to `dist/`.

## Content

- `src/content/bio.md` — profile metadata used by the sidebar
- `src/content/projects/` — verified project entries; set `published: true` to publish an entry
- `src/pages/experience/index.astro` — verified work experience
- `src/pages/skills/index.astro` — verified skills and tools
- `public/images/` — image assets
- `public/documents/` — downloadable documents

The main navigation and page visibility are configured in `src/config/navigation.ts` and `src/config/pages.ts`.
The site uses Astro 6, Tailwind CSS 4, a two-column layout, and a configurable light/dark theme.
