# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Local development (uses properties/.env.dev)
npm run start:local

# Production dev server (uses properties/.env.prod)
npm run start:prod

# Build for staging / production
npm run build:stage
npm run build:prod

# Production deploy (installs deps, builds, restarts PM2 as 'blync_frontend')
./build.sh

# Run tests (interactive watch mode)
npm test

# Run a single test file
npm test -- --testPathPattern=<filename>
```

Environment files live in `properties/` (`.env.dev`, `.env.stage`, `.env.prod`). The base API URL is resolved at runtime from `window.location.hostname:8080/api/v1` — no env variable controls it.

The production build is served by `server.js` (Express on port 2001) which serves the static `build/` folder and returns `index.html` for all routes.

## Architecture

### Routing — data-driven + dynamic require

Routes are declared as plain objects in [src/routes/routes.js](src/routes/routes.js). The `AppRoutes` component in [src/routes/index.js](src/routes/index.js) iterates over this config and dynamically loads layouts and screens via `require()` at render time — no static imports. Adding a new route means:
1. Add an entry to `routes.js` (with `layout`, `path`, `childPath`, `screen`).
2. Create the matching screen under `src/screens/<camelCasedScreenName>/index.js`.

### Layouts

Two layouts live in `src/layouts/`:
- **AuthLayout** — unauthenticated pages (login, forgot password, OTP, reset).
- **MainLayout** — authenticated pages; renders `<Header>` + `<SideBar>` + `<main>` content slot.

### State management

Redux store ([src/redux/store.js](src/redux/store.js)) uses `redux-persist`. Only the `auth` slice is persisted to `localStorage`. Slices:

| Slice | Responsibility |
|---|---|
| `auth` | User session, token, profile |
| `common` | Shared/global UI state |
| `user` | User management CRUD |
| `datasource` | Data source CRUD |
| `replications` | Multi-tab replication builder, drag-and-drop table mapping |
| `dashboard` | Dashboard metrics |
| `errorReplications` | Error replication data |

Async API calls are written as plain Promises inside slice files (not `createAsyncThunk`). Dispatch is used only when the result needs to update Redux state.

### API service layer

[src/services/index.js](src/services/index.js) exports a single `request()` function that wraps axios. It:
- Reads the auth token directly from the Redux store via `getTokenFromStore()`.
- Shows/hides the global Loader automatically via imperative ref (`isLoader` param).
- Redirects to `/auth/login` on 401 and shows a toast on 403/other errors.

All endpoint strings are in [src/services/endpoints.js](src/services/endpoints.js).

### Global imperative UI refs

Three singleton components are mounted once in `AppRoutes` and controlled via imperative refs — not React state:
- **Loader** (`src/components/loader`) — call `showLoader(true/false)` from `src/utils`.
- **Toast** (`src/components/toast`) — call `showToast(message, status)`.
- **RightDrawer** (`src/components/rightSideDrawer`) — call `openRightDrawer(data)` / `dismissRightDrawer()`.

These helpers are all exported from [src/utils/index.js](src/utils/index.js).

### Styling

- Global SCSS variables/tokens: [src/theme/variables.scss](src/theme/variables.scss).
- Color constants (JS): [src/theme/colors.js](src/theme/colors.js).
- Each screen/component has a co-located `styles.scss`.
- UI libraries in use: Chakra UI, Ant Design, MUI, Bootstrap/react-bootstrap. New components should favour the existing library already used in that area rather than introducing another.

### Key domain concepts

The core feature is **data replication** — configuring pipelines that move data between heterogeneous databases (SQL Server, Oracle, Postgres, MySQL, Couchbase, IBM DB2, Hadoop). The multi-step flow is:
1. `CreateReplication` — pick source/destination DB type and data source, configure connection.
2. `MapTablesForReplication` — drag-and-drop table/column mapping between source and destination schemas.
3. `Replications` — list and manage existing replications.
4. `ErrorReplications` — view replication errors.

The replication Redux slice holds tab state for the multi-tab mapping UI.
