# Claude Workspace Notes

## Stack
- React 19
- TypeScript
- Vite 8
- Tailwind CSS v4 via `@tailwindcss/vite`

## Quick Start
```bash
npm install
npm run dev
```

## Useful Commands
- `npm run dev` - start local dev server
- `npm run build` - type-check and production build
- `npm run lint` - lint project
- `npm run preview` - preview production build

## Project Structure
- `src/main.tsx`: app entrypoint
- `src/App.tsx`: main UI component
- `src/index.css`: Tailwind v4 import + base layer
- `vite.config.ts`: Vite config with React + Tailwind plugin

## Tailwind v4 Notes
- Tailwind is enabled by adding `tailwindcss()` to Vite plugins.
- No `tailwind.config.*` file is required for basic setup in v4.
- Use utility classes directly in TSX.

## Agent Conventions
- Keep components small and typed.
- Favor utility classes over custom CSS.
- Run `npm run build` after non-trivial refactors.
