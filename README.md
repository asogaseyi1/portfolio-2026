# Portfolio 2026

Single-page developer portfolio built with React 19, TypeScript and Vite.

## Develop

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build
```

## Editing content

All content is typed data. There's no need to touch the components.

| File | What it holds |
| --- | --- |
| `src/data/profile.ts` | Name, headline, summary, links (email / LinkedIn / résumé are optional), skills |
| `src/data/projects.ts` | `featuredProject` (ParkShare) and the `projects` grid |
| `src/data/types.ts` | `Project`, `Profile`, `SkillGroup` types |

Every project has a `status` of `completed`, `in-progress` or `idea`. The filter chips and hero stats are derived from these statuses automatically. `hue` (0–360) sets the colour of each card's art.

## Structure

```
src/
  components/   Nav, Hero, FeaturedProject, Projects, ProjectCard, Skills, Contact, Reveal, Icons
  hooks/        useTheme (persisted light/dark), useInView (scroll reveal), useActiveSection (nav highlight)
  styles/       global.css: design tokens, light/dark themes, layout, motion
```

## Deploy

Import the repo in Vercel. It auto-detects Vite (build `npm run build`, output `dist`).
