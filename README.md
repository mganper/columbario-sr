# columbario-sr

Aplicación de escritorio para la gestión de un **columbario**, construida sobre la base arquitectónica de `acolyte-selector`: **Angular** (renderer) empaquetado con **Electron** (shell), con persistencia local en **SQLite** (`better-sqlite3`) a través de IPC.

## Licencia

El código original de este proyecto se distribuye bajo la [PolyForm Noncommercial License 1.0.0](LICENSE), que prohíbe los usos comerciales. Las dependencias y otros componentes de terceros conservan sus propias licencias.

## Estado actual

Módulo **`nicho`** implementado: CRUD de nichos del columbario (código, nombre, apellidos, fechas de defunción/entrada/fin de cesión, contacto, teléfono y notas) con persistencia local en SQLite, interfaz en español y tests. Los nuevos contextos acotados se añadirán como módulos en `src/app/features/`.

## Stack

- Angular (Standalone Components, Signals, Router lazy-loaded)
- Electron (procesos main + preload, puente IPC)
- SQLite local vía `better-sqlite3` (proceso main de Electron)
- Arquitectura hexagonal (Ports & Adapters) + DDD + CQRS, organizada por entidad de dominio (`domain/`, `application/`, `infrastructure/`, `presentation/`)
- i18n: `src/app/l10n/es.ts` (español, único locale)
- Lint: ESLint estricto (Angular ESLint presets). Tests: Karma + Jasmine (ChromeHeadless)

## Scripts

```bash
pnpm install        # instalar dependencias
pnpm start          # servidor de desarrollo de Angular
pnpm run electron   # lanzar la app Electron (dev)
pnpm run build      # build de producción
pnpm test           # tests unitarios y de componente
pnpm run lint       # lint estricto
pnpm run format     # formateo con Prettier
pnpm run make       # empaquetado de distributables
```

## Releases de escritorio

Al publicar una Release en GitHub, el workflow `Build and publish desktop releases` construye automáticamente:

- macOS Intel y Apple Silicon: imagen `.dmg`.
- Windows x64: instalador `.exe` NSIS, con opción para elegir la carpeta de instalación.
- Linux x64: ejecutable portable `.AppImage`.

Los ficheros quedan adjuntos a la Release para descargarlos desde la página **Releases** del repositorio. El workflow toma la versión de la etiqueta publicada (por ejemplo, `v1.2.3` genera instaladores `1.2.3`), por lo que no es necesario actualizar manualmente `package.json` para cada Release.

El workflow `Windows installer` sigue disponible para validar cambios en `main`, pull requests o lanzarlo manualmente desde **Actions**; su artefacto temporal se conserva durante 30 días. `better-sqlite3` se incluye como dependencia de producción para que Electron tenga acceso a SQLite en la aplicación instalada.

Los paquetes de macOS se generan sin firma ni notarización; macOS puede mostrar una advertencia al abrirlos. La distribución firmada requiere configurar certificados y secretos de Apple Developer.

## Requisitos

- Node.js (LTS, actual) con pnpm
- Angular CLI (ver `package.json`)
- SQLite (módulo nativo `better-sqlite3`, incluido en el build de Electron)

## Estructura

```
src/app/
├── core/           # servicios compartidos y fachada de base de datos por IPC
├── l10n/           # recursos de traducción (es)
├── shared/         # UI compartida (layout, tablas, botones, modales, etc.)
└── features/
    └── nicho/      # contexto acotado del nicho (domain/application/infrastructure/presentation)
electron/           # proceso main + preload (SQLite y puente IPC)
```

Las reglas de arquitectura y el orden de implementación están en `AGENTS.md`.
