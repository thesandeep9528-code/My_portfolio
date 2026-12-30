# Sandeep Kumar’s Portfolio

A responsive developer portfolio built with Next.js, React, TypeScript and Tailwind CSS. It runs without an API key.

## Getting started

```bash
npm ci
npm run dev
```

Open http://localhost:3000 in your browser.

## Checks

```bash
npm run lint
npm run build
npm run start
```

## Personalize

Edit `src/lib/content.ts` to update the profile, project details, skills and links. Add a resume under `public` and set its path in the profile if desired.

## Deploy to Vercel

Import this repository into Vercel and select the Next.js framework preset.
Use the repository root as the project directory and leave the output directory
at its default. The build command is `npm run build`. No API key or environment
variables are required for the portfolio.

Keep local environment files and secrets out of Git. Changes pushed to the
connected production branch can trigger a deployment automatically.
