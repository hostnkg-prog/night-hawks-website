# Night Hawks Esports Website

Official website for Night Hawks Esports, a Tamil Nadu gaming and esports organization. Built with Next.js, React, TypeScript, and Tailwind CSS.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Main pages

- `/` — organization overview and featured past champions
- `/about` — organization history, guilds, leadership, and crew
- `/collaborators` — official collaborators
- `/teams` — official jersey showcase
- `/news` — organization services
- `/contact` — media updates, broadcasts, and contact links
- `/results` — past tournament champions
- `/tournaments` — upcoming and active tournament listings

## Tournament publishing

Tournament records live in `src/data/mock-data.ts`. The list intentionally remains empty until Night Hawks confirms the event details. Do not add demo names, invented dates, fees, prize pools, team counts, or registration URLs.

For each confirmed event:

1. Add the complete and verified tournament record.
2. Create its Google Form and copy the public responder URL (a `forms.gle` link or Google Forms `viewform` URL).
3. Add that URL to the tournament's `registrationUrl`.
4. Set the correct registration status and the real registration start/end dates.
5. Preview the feature branch and test the listing, detail page, and registration button before merging to `main`.

The site validates the form URL and registration dates in India time. It does not store submissions. Google Forms and its linked Google Sheet manage responses. Never use a Google Forms owner/editor URL.

## Deployment workflow

Use a feature branch for changes, inspect its Vercel preview, and merge into `main` only after verification and approval.
