# Lechler Nozzle Selector Tool

A static React application built with Vite.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The deployable static output is written to `dist/`. To verify it locally:

```bash
npm run preview
```

## Vercel

The included `vercel.json` configures Vercel to:

- use the Vite framework preset
- run `npm run build`
- publish the `dist` directory
- serve `index.html` as the SPA fallback

Import the repository into Vercel and deploy; no additional build settings are
required.
