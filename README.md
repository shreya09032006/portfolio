# Portfolio — MERN

- `client/` — Vite + React + TypeScript + Tailwind (hero section lives in `src/components/Hero.tsx`)
- `server/` — Express + Mongoose (`/api/health`, `POST /api/messages`)

## Run

```bash
npm run install:all
cp server/.env.example server/.env   # set MONGODB_URI
npm run dev                          # client :5173, API :5000 (proxied via /api)
```

## Edit

- Copy, nav and footer text: `client/src/content.ts`
- Your photo (transparent cutout): `client/public/portrait.png`
- Background image URL: `client/src/content.ts`

## Production

`npm run build`, then `NODE_ENV=production npm start --prefix server` serves the built client from Express.
