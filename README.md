# Lokallagsportalen – Frontend

React + TypeScript app built with Vite.

## Requirements

- Node.js <your version> (LTS)
- pnpm <your version>

Check with `node -v` and `pnpm -v`.

## Getting started

```powershell
git clone <repo-url>
cd Lokallagsportalen/frontend
pnpm install
pnpm dev
```

Open http://localhost:5173.

## Scripts

| Command             | What it does                                 |
| ------------------- | -------------------------------------------- |
| `pnpm dev`          | Start the dev server                         |
| `pnpm build`        | Type check and build for production (`dist`) |
| `pnpm lint`         | Run ESLint (`pnpm lint --fix` to auto-fix)   |
| `pnpm format`       | Format all files with Prettier               |
| `pnpm format:check` | Check formatting without changing files      |
| `pnpm typecheck`    | Run the TypeScript type check                |

Before opening a PR, run:

```powershell
pnpm lint; pnpm format:check; pnpm typecheck; pnpm build
```

## Pages

| Route               | Page               |
| ------------------- | ------------------ |
| `/`                 | Event list         |
| `/events/:id`       | Event details      |
| `/admin/events/new` | Create a new event |
| anything else       | Page not found     |

Routes are defined in `src/App.tsx`. All pages share the layout in
`src/components/Layout.tsx` (header, content, footer).

## Project structure

```
src/
  components/   Shared components (Layout, AsyncState)
  pages/        One file per route
  fakeApi.ts    Fake data until the backend is connected
  App.tsx       Routes
  main.tsx      App entry point
```

## Conventions

### Loading, error and empty states

Use `AsyncState` for any data that loads, instead of writing your own
loading or error messages:

```tsx
<AsyncState
  loading={loading}
  error={error}
  isEmpty={items.length === 0}
  emptyText="No events yet."
>
  {/* content */}
</AsyncState>
```

To see each state on the home page:

- `/`: list (after 1 second of loading)
- `/?state=empty`: empty state
- `/?state=error`: error state

Work out `loading` from your state instead of calling `setLoading(true)` at
the start of an effect. The React hooks lint rule reports that as an error.
See `src/pages/HomePage.tsx` for an example.

### Styling

Keep styling plain. The visual design comes from the designer later, so
don't add UI libraries yet. Use semantic HTML (`header`, `main`, `footer`,
`nav`) and make sure pages work on phone-sized screens.

### Imports

Import React Router from `"react-router"`. Never import from internal paths
such as `"react-router/internal/..."`, even if your editor suggests them.

### Formatting and linting

Prettier handles formatting and ESLint handles code problems. With VS Code
and the ESLint and Prettier extensions installed, files are formatted on
save (see `.vscode/settings.json`).

### Branches

Create a branch from `main` for each issue:

- `feature/<issue-number>-short-description` for new features
- `fix/<issue-number>-short-description` for bug fixes

Example: `feature/12-frontend-skeleton`

### Pull requests

- Link the issue in the PR description.
- Lint, format check, type check and build must pass.
- At least one other team member must approve before merging.
- Whoever opened the PR merges it after approval.
