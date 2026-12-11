# Columbario SR — Project Configuration

## Description

Desktop-first app (mobile planned for the future) to manage a **columbario**: niches, reservations, deceased persons and related records. The project is being scaffolded from the `acolyte-selector` base; domain modules will be added once the requirements are confirmed.

## Tech Stack

| Area | Technology |
|---|---|
| **Project type** | Single **Angular** application (client-side only, no backend server) packaged with **Electron** for the desktop shell |
| **Package manager** | **pnpm** |
| **Language** | **TypeScript** (strict) |
| **Framework** | **Angular** (latest/modern version) |
| **Desktop shell** | **Electron** (main + preload processes, IPC bridge) |
| **Architecture** | Hexagonal (Ports & Adapters) + DDD + CQRS organized **by domain entity (modules)** + MVVM |
| **State management** | Angular **Signals** for simple state; **NgRx** (Component Store) for complex flows/events |
| **Database** | SQLite local via **better-sqlite3** (lives in the Electron main process, exposed to the renderer through IPC) |
| **Code generation** | Angular CLI / schematics |
| **Lint** | **ESLint** (strict, no warnings) + Angular ESLint presets |
| **DI** | **Angular built-in DI** (`providedIn: 'root'` + module-scoped providers) |
| **Localization (i18n)** | Spanish (`es`) as the only/default locale, resources under `src/app/l10n/` |
| **Targets** | Desktop first (macOS, Windows) via Electron |
| **CI/CD** | GitHub Actions (pending) |

## Project Structure

Modules are organized **by domain entity**: each bounded context is a self-contained folder carrying its own `domain/`, `application/`, `infrastructure/` and `presentation/`.

```
columbario-sr/
├── src/
│   ├── main.ts                     # Angular bootstrap (renderer)
│   ├── app/
│   │   ├── app.component.ts        # Root component
│   │   ├── app.routes.ts           # Router (feature routes are lazy-loaded)
│   │   ├── core/                   # Shared errors, utils, constants, database IPC facade (non-domain)
│   │   │   └── database/           # typed SQLite access through Electron IPC (better-sqlite3 in main)
│   │   ├── l10n/                   # Translation resources (es)
│   │   ├── shared/                 # Reusable UI + infrastructure (layout, sidebar, toasts, dialogs)
│   │   ├── features/               # One folder per bounded context (currently empty)
│   │   │   └── <entity>/
│   │   │       ├── domain/         # Entities & VOs, repository ports, domain services (pure TS)
│   │   │       ├── application/    # Commands + handlers, Queries + handlers
│   │   │       ├── infrastructure/ # SQLite-backed repository adapters (via IPC)
│   │   │       └── presentation/   # Views + ViewModel (Signals/NgRx store)
│   ├── types.d.ts                  # DB row types + typed window API contract
│   └── index.html
├── electron/
│   ├── main.js                     # Electron main process (window + SQLite via better-sqlite3)
│   └── preload.js                  # Context-safe IPC bridge (exposed API to the renderer)
├── angular.json
├── package.json
└── tsconfig.json
```

## Branch Strategy (Only `main`)

- `main` — Only permanent branch, production.
- Short-lived branches for work: `feat/<name>` (features), `fix/<name>` (bug fixes). Created from `main`, merged back via PR.
- Direct pushes to `main` only when explicitly allowed by the user.

## Architecture Rules (Non-negotiable)

### General
- No commits, pushes, or PRs without explicit user permission
- No business logic in views, ViewModels (Signals/NgRx), or templates
- No bypassing CQRS by calling repositories from presentation code
- Do not mix command and query responsibilities
- Do not add new architectural layers beyond the existing pattern
- No `any` / `unknown` abuse unless explicitly requested; strict TypeScript
- No TODO/FIXME without explicit permission
- No adding libraries without explicit permission

### Modular structure (by domain entity)
- Each bounded context is a **module folder** in `features/` with its own `domain/`, `application/`, `infrastructure/` and `presentation/`.
- **Dependency direction inside each module**: Infrastructure → Application → Domain.
- **Cross-module dependencies**: a module depends on others ONLY through their `domain/` ports or `application/` handlers. It must NEVER import another module's `presentation/` or `infrastructure/`.
- Do not mix different entities inside a single module folder.

### Domain (DDD)
- **Domain layer** (module `domain/`): Entities, Value Objects, Repository interfaces, Domain services. Must NEVER import Angular, Electron, RxJS, or any infrastructure code.
- **Application layer** (module `application/commands/`, `application/queries/`): Command and Query handlers. Orchestrate domain logic and use ports (abstract repositories) injected via DI.
- **Infrastructure layer** (module `infrastructure/`): concrete repositories implementing the ports defined in the module `domain/`. They talk to SQLite through the `core/database/` IPC facade. Row/record ↔ domain entity mapping happens ONLY in mappers inside this layer.
- **Presentation layer** (module `presentation/`): MVVM. Views, ViewModel (Signals/NgRx store) holding state, and calls Commands/Queries via application handlers. No business logic.
- ViewModels render state via Angular template bindings/reactive forms. They never call infrastructure directly.
- Repositories: `XRepository` interface in module `domain/`, `XDatabaseRepository` (better-sqlite3 via IPC) implementation in module `infrastructure/`.

### Angular / TypeScript
- Angular **Signals** for local/reactive state; **NgRx Component Store** for complex flows/events
- Standalone components by default; lazy-loaded routes per feature
- Strict TypeScript (`strict: true`), no `any` leaks
- SQLite access through the `core/database/` IPC facade; never import Electron APIs outside `electron/` and `core/database/`
- Strict lints (Angular ESLint presets): `pnpm run lint` must be clean before PR
- **Hardcoded strings are forbidden** in templates, ViewModels, and stores. Every user-facing string MUST come from an i18n resource (`src/app/l10n/`).
- Domain errors are modeled as **error codes/enums**, never as message strings, so `domain/` (pure TS) never depends on l10n or Angular.
- Angular DI is used for dependency injection (`providedIn: 'root'` or feature-scoped providers); domain code stays framework-free.

### Database (SQLite via Electron IPC)
- All `better-sqlite3` and raw SQL live in the **Electron main process** (`electron/main.js`).
- The renderer accesses the database ONLY through the `core/database/` IPC facade and the `preload.js` bridge.
- No raw SQL outside `electron/` and module `infrastructure/`
- Schema changes are reflected centrally in the main process DB initialization (`migrate`).

## Feature Implementation Order

1. Confirm the bounded contexts with the user before creating domain modules
2. Add/adjust domain model and invariants in `features/<module>/domain/`
3. Add/adjust command/query handler in `features/<module>/application/`
4. Add repository adapter in `features/<module>/infrastructure/` using the `core/database/` IPC facade
5. Build ViewModel (Signals/NgRx store) and views in `features/<module>/presentation/`
6. Register the lazy-loaded route in `app.routes.ts` and the nav entry in `sidebar.component.ts` using i18n labels
7. Add tests (unit + component; e2e if the flow touches the DB stack)
8. Run `pnpm run lint` and `pnpm test` before marking as complete

## Scripts

```bash
pnpm install                           # install deps
pnpm start                             # run Angular dev server
pnpm run electron                      # launch the Electron app (dev)
pnpm run build                         # production build (renderer + electron)
pnpm test                              # unit + component tests
pnpm run lint                          # strict lint (ESLint)
pnpm run format                        # formatting (Prettier)
pnpm run make                          # package distributables
```

## Requirements

- Node.js (LTS, current) with pnpm (corepack or standalone install)
- Angular CLI (see `package.json`)
- SQLite support (better-sqlite3 native module, included in the Electron build)
- macOS / Windows for desktop packaging

## Current Status

Base scaffold complete: Angular + Electron + SQLite IPC + shared UI + i18n skeleton.
`src/app/features/` is intentionally empty — domain modules will be created from the confirmed requirements.
