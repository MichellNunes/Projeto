# AGENTS.md

## Cursor Cloud specific instructions

### Project overview

CineWave is a client-side-only React + TypeScript SPA (no backend, no database). All catalog data is hardcoded in `src/App.tsx`. See `package.json` scripts for standard commands.

### Running the dev server

```bash
npm run dev -- --host 0.0.0.0
```

The `--host 0.0.0.0` flag is required in Cloud Agent VMs so the dev server binds to all interfaces. The server runs on port 5173 by default.

### Lint / Build / Dev commands

Standard npm scripts — see `package.json`:
- `npm run lint` — ESLint
- `npm run build` — TypeScript type-check + Vite production build
- `npm run dev` — Vite dev server

### Notes

- No automated test suite is configured. Verification is via `npm run lint` and `npm run build`.
- No environment variables or secrets are needed.
- Poster images load from `images.unsplash.com`; the app works without them but images won't display if the CDN is unreachable.
