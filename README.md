# Portfolio Website

A responsive personal portfolio site for Vishal Ravishankar, showcasing background, experience, projects, and resume.

## Features

- **Pages:** Home, About, Experience, Projects, and Resume (embedded PDF in a scrollable card)
- **Light/dark theme toggle** — persisted in `localStorage` and applied before first paint to avoid a flash
- **Responsive layout** with a dedicated large-screen (1800px+) layout for About
- **Data-driven Projects page** — projects live in a typed array and support highlighted keywords and optional GitHub links

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS 3](https://tailwindcss.com/) with [shadcn/ui](https://ui.shadcn.com/) conventions (Radix Slot, class-variance-authority, tailwind-merge)
- [lucide-react](https://lucide.dev/) icons

## Getting Started

The app lives in the [portfolio-website/](portfolio-website/) folder.

```bash
cd portfolio-website
npm install
npm run dev
```

The dev server runs at http://localhost:5173 by default.

### Scripts

| Command           | Description                                 |
| ----------------- | ------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR          |
| `npm run build`   | Type-check (`tsc -b`) and build to `dist/`  |
| `npm run preview` | Serve the production build locally          |
| `npm run lint`    | Run ESLint                                  |

## Project Structure

```
portfolio-website/
├── public/
│   ├── icons/            # Favicon
│   ├── images/           # Profile photos (home, about)
│   └── resume/           # Resume PDF shown on the Resume page
└── src/
    ├── components/
    │   ├── layout/       # Navbar (with theme toggle)
    │   └── ui/           # Button, ProjectCard
    ├── data/projects.ts  # Project entries
    ├── lib/              # theme hook, class-name utils
    ├── pages/            # Home, About, Experience, Projects, Resume
    └── routes/           # AppRouter
```

## Customizing

- **Projects:** edit [portfolio-website/src/data/projects.ts](portfolio-website/src/data/projects.ts). Each entry takes `year`, `title`, `type`, `techStack`, `description[]`, optional `keywords[]` (phrases in the description to highlight), and an optional `link`.
- **Resume:** replace the PDF in `portfolio-website/public/resume/`.
- **Page content:** edit the files in `portfolio-website/src/pages/`.
