# AGENTS.md

## Cursor Cloud specific instructions

**CineWave** is a client-side-only React SPA (no backend, no database, no Docker). All data is hardcoded in `src/App.tsx`.

### Quick reference

| Task | Command |
|------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (Vite on port 5173) |
| Lint | `npm run lint` (ESLint) |
| Build | `npm run build` (TypeScript check + Vite production build) |
| Preview prod build | `npm run preview` |

See `README.md` for the full script list.

### Notes

- There are no automated tests configured in this project. Verify changes via `npm run lint` and `npm run build`.
- Use `npm run dev -- --host 0.0.0.0` to expose the dev server on all interfaces (needed for browser access in cloud VMs).
- Images are loaded from `images.unsplash.com`; internet access is needed for poster images to display, but the app functions without them.
