# Super List

One place for all your lists: grocery, shopping, travel, reading, watching, to-dos and more.
Mobile-first and responsive: the sidebar becomes a slide-out drawer on phones.

## Tech Stack

Same as prompt-repo.

- **Framework**: Next.js 15 (App Router)
- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS 3.4, with Modular Design System (MDS) tokens in `tailwind.config.js`
- **Database**: none yet. Lists are held in server memory (see below). Planned: Neon Postgres, same as prompt-repo
- **Icons**: Lucide React
- **Tests**: Vitest
- **Hosting**: Vercel

## Getting Started

```bash
npm install
npm run dev
```

```bash
npm run test:run   # unit tests
npm run build      # production build
```

## Data storage

There is no database yet. `src/lib/db/index.ts` is an in-memory store, so **data is lost when the server
restarts** (and is not reliable on Vercel, where each serverless instance has its own memory).
When you add a database, replace the function bodies in that one file and keep the signatures; the API
routes and UI don't change. The data model is described in the file's header comment.

## Notes

- There is **no login**: anyone who can reach the deployed URL can see and edit the lists. Add auth
  (prompt-repo has a reference implementation) before sharing the URL publicly.
- Design: MDS rules from the `mds-*` skills are applied in code: navy primary buttons `#1B2D4F`, deep-red sidebar `#991B1B`,
  outlined text fields and dropdowns, 16px cards with the standard shadow, flat icon sidebar with the logo inside it.
  Static cards have no border; interactive cards do.
