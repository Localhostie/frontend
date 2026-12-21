# Lokallagsportalen – Frontend

React + TypeScript app built with Vite.

## Requirements

- Node.js 26 (LTS)
- pnpm 12

Check with `node -v` and `pnpm -v`.

## Getting started

```powershell
git clone https://github.com/Localhostie/frontend.git
cd frontend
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
| `pnpm generate:api` | Regenerate the API types from the backend    |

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
`src/layouts/MainLayout.tsx` (header, content, footer).

## Project structure

```
src/
  api/          API client, one file per resource, and generated types
  components/   Shared components (AsyncState)
  layouts/      Page layouts (MainLayout)
  pages/        One file per route
  App.tsx       Routes
  main.tsx      App entry point
```

## API types

The types and functions in `src/api/generated` are generated from the
backend's OpenAPI spec. Never edit that folder by hand.

To regenerate them after a backend change:

1. Start the backend. In the backend repo, run
   `dotnet run --launch-profile http`.
2. In this repo, run `pnpm generate:api`.
3. Commit the changes in `src/api/generated`.

To call the API from a page, copy the pattern in `src/api/events.ts`.
`src/pages/HomePage.tsx` shows how to use it.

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

Prettier handles formatting and ESLint handles code problems.

To format on save in VS Code:

1. Install the recommended extensions. VS Code suggests them when you open
   the project (from `.vscode/extensions.json`):
   - [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) (`esbenp.prettier-vscode`)
   - [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) (`dbaeumer.vscode-eslint`)
2. Create `.vscode/settings.json` (it is not committed, so you can keep your
   own editor settings) with:

   ```json
   {
     "editor.formatOnSave": true,
     "editor.defaultFormatter": "esbenp.prettier-vscode"
   }
   ```

3. Save any file and check that it is formatted. If nothing happens, open
   the Command Palette, run **Format Document With...**, and choose
   Prettier as the default.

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
