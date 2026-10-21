This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.


## Tournament registration links

Each tournament has its own `registrationUrl` in `src/data/mock-data.ts`.

1. Create the Google Form for that tournament when you are ready.
2. Copy the published responder link from Google Forms.
3. Paste that exact URL into the matching tournament's `registrationUrl` field. Leave it as an empty string until the real form exists.
4. Set the tournament's registration status to `REGISTRATION_OPEN` (or `REGISTRATION_CLOSING`) and update `registrationStart` / `registrationEnd` to the real registration dates.
5. Commit the changes to the development branch and check the preview before merging to `main`.

The website only links to the form; it does not store registration responses. Google Forms and its linked Google Sheet manage submissions. A form link is only shown as an active registration action while the tournament status and registration dates allow entries. Never put an edit/owner URL in `registrationUrl`; use the public responder link.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## Publishing a confirmed tournament

The tournament list intentionally starts empty. Add an entry to the `tournaments` array only after the event name, game, schedule, fees, prize pool, format, rules, and team limits have been confirmed by Night Hawks. Do not publish sample/demo events as real competitions.

Before enabling registration, set the confirmed registration dates and status, then add the public Google Forms responder URL (a `forms.gle` link or Google Forms `viewform` URL). Owner/editor links are rejected by the registration-link check. Registration responses remain in Google Forms and its linked Google Sheet; the website does not store them.
