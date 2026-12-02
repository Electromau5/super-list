# Super List

One place for all your lists: grocery, shopping, travel, reading, watching, to-dos and more.
Mobile-first and responsive: the sidebar becomes a slide-out drawer on phones.

## Tech Stack

Same as prompt-repo.

- **Framework**: Next.js 15 (App Router)
- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS 3.4, with Modular Design System (MDS) tokens in `tailwind.config.js`
- **Database**: PostgreSQL (Neon serverless) in production; in-memory store for local development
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

`src/lib/db/index.ts` picks the store:

| Environment | Store | Setup |
|---|---|---|
| `npm run dev`, tests | In-memory (`memory.ts`). **Data is lost when the server restarts.** | None |
| Production build (Vercel, `npm start`) | Neon Postgres (`postgres.ts`) | `DATABASE_URL` (set by the Vercel Neon integration) |

A production build without `DATABASE_URL` fails with an error instead of silently using memory.
Tables (`lists`, `items`) are created automatically on first request; there is no migration step.
Both stores implement the `Db` interface in `types.ts`, so the API routes and UI don't know which is in use.

## Notes

- There is **no login**: anyone who can reach the deployed URL can see and edit the lists. Add auth
  (prompt-repo has a reference implementation) before sharing the URL publicly.
- Design: MDS rules from the `mds-*` skills are applied in code: navy primary buttons `#1B2D4F`, deep-red sidebar `#991B1B`,
  outlined text fields and dropdowns, 16px cards with the standard shadow, flat icon sidebar with the logo inside it.
  Static cards have no border; interactive cards do.
