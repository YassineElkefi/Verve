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

## Learning features

Verve includes a dashboard, courses, vocabulary, revision, progress, achievements, and settings. Settings let learners choose a display name, weekly lesson goal, learning focus, and theme. Weekly lesson goals count completions from Monday through Sunday.

Achievements unlock automatically from lesson completions, vocabulary unlocked and mastered, review activity, learning streaks, and XP. Account preferences, progress, vocabulary reviews, and achievements are stored in MongoDB. Appearance theme remains a browser-only preference.

The course catalog previews German A2–C2 and beginner Spanish, French, Italian, and English. German placement testing estimates a CEFR starting level from grammar, vocabulary, reading, and everyday-use questions; results are saved to the learner account. Registered lessons use a shared course registry and route, while the German conversation lab supports typed replies and browser speech recognition.

## Backend setup

1. Use Node.js 20.19 or newer, start a MongoDB deployment, and copy `.env.example` to `.env.local`.
2. Set `MONGODB_URI` to the deployment connection string. Optionally set `MONGODB_DB` (defaults to `verve`).
3. Run `npm run dev`, then create an account at `/register`.

The application creates the required unique and TTL indexes when the database is first used. Keep the MongoDB URI server-only; do not prefix it with `NEXT_PUBLIC_`. The driver connection is reused between requests and uses its defaults until deployment concurrency and connection metrics justify tuning.

Existing browser-stored progress and reviews are not imported automatically; sign-in starts a new account-scoped data set.

Before a public production launch, add deployment-appropriate sign-in rate limits, email verification, and account recovery.

REST endpoints are under `/api/auth` (register, login, logout) and `/api/user` (progress, vocabulary, preferences, achievements). User endpoints require the session cookie. Monitor MongoDB `connections.current` and `connections.totalCreated`, along with request latency, before changing connection-pool settings.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
