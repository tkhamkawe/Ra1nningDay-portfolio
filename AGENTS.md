# PTK portfolio

Personal portfolio: Next.js 15 App Router, plain JS/JSX, Tailwind 4, next-themes. Front-end only, no database.

## Commands
- `npm run dev`: local server on http://localhost:3000
- `npm run lint` and `npm run build`: both must pass before a PR; neither needs env vars

## Where things live
- All copy, name, links, contact address, jobs, awards and projects: `src/content/site.js`. A project with `detail` gets a page at `/project/<slug>`.
- Colours for both modes: the `:root` and `.dark` blocks in `src/app/globals.css`. Check every visual change in dark and light.
- PDF shown at `/portfolio`: `public/plam-portfolio.pdf` (its page count and size are written in `src/app/portfolio/page.jsx`).
- Contact form: `src/app/api/contact/route.js` sends mail through Resend and returns 503 unless the names in `.env.example` are set.
- Redirects for old URLs: `next.config.js`, plus the fallback in `src/app/project/[id]/page.jsx`.

## Rules
- Every claim, number and technology must come from the owner. Do not invent any.
- No phone number or email address in page text, and no client screenshots or data.
- Pushing to `main` deploys to production on Vercel. Open a PR; the owner merges.
- Keep temporary agent notes in `.agent/` (gitignored).
