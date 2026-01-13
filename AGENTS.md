# Repository Guidelines

## Project Structure & Module Organization
- `index.tsx` boots the React app and mounts `App.tsx`.
- `App.tsx` orchestrates top-level state and routing between screens.
- `components/` holds screen components (PascalCase `*.tsx`, e.g., `LoginScreen.tsx`).
- `types.ts` centralizes shared TypeScript types.
- `index.html`, `vite.config.ts`, and `tsconfig.json` define the Vite runtime and build tooling.

## Build, Test, and Development Commands
- `npm install` installs dependencies.
- `npm run dev` starts the Vite dev server for local development.
- `npm run build` creates the production bundle in `dist/`.
- `npm run preview` serves the production build locally.

## Coding Style & Naming Conventions
- Use TypeScript with React function components and hooks.
- Keep indentation consistent with the file you are editing (current files mix 2 and 4 spaces).
- Use `PascalCase` for component files and component names, `camelCase` for variables/functions.
- Prefer colocating UI logic with the component; keep shared types in `types.ts`.

## Testing Guidelines
- No test framework or `npm test` script is configured yet.
- If adding tests, use `*.test.tsx` or `components/__tests__/` and add a script to `package.json`.
- Document any new test command here and in `README.md`.

## Commit & Pull Request Guidelines
- The repository has no commit history yet; use concise, imperative commit messages (e.g., "Add friend request validation").
- Include scope or issue IDs when relevant (e.g., `ui: ...`, `#123`).
- PRs should include a clear summary, testing steps, and screenshots for UI changes.
- Call out any configuration or environment updates explicitly.

## Configuration & Secrets
- Local secrets live in `.env.local` (e.g., `GEMINI_API_KEY`).
- Never commit secret values; keep `.env.local` untracked.
