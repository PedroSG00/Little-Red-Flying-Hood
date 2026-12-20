# Little Red Flying Hood

[Español](#español) · [English](#english)

## Español

Juego arcade de navegador en el que guías a Caperucita por un bosque nocturno. Esquiva fantasmas, cajas y manzanas, recoge monedas e intenta aguantar lo suficiente para superar tu puntuación.

### Jugar en local

1. Clona o descarga este repositorio.
2. Abre [`index.html`](index.html) en un navegador de escritorio.
3. Pulsa **Play!** para iniciar la partida.

El juego usa HTML, CSS, JavaScript y Canvas 2D. No requiere instalar paquetes ni compilar el proyecto.

| Tecla | Acción |
| --- | --- |
| Espacio | Volar |
| Flecha abajo | Descender más rápido |

Empiezas con tres vidas. Los fantasmas y las cajas te quitan vidas; las manzanas pueden acabar con la partida. Si tienes menos de tres vidas y reúnes al menos tres monedas, el juego canjea tus monedas por una vida.

### Estructura del proyecto

| Ruta | Contenido |
| --- | --- |
| [`index.html`](index.html) | Pantalla de inicio y canvas del juego. |
| [`src/game/`](src/game/) | Reglas independientes del navegador: tiempo de juego, movimiento, colisiones y canje de monedas. |
| [`src/browser/`](src/browser/) | Arranque, bucle de partida, Canvas, entrada, audio y estilos. |
| [`img/`](img/) y [`sound/`](sound/) | Sprites, fondos, música y efectos. |
| [`tests/`](tests/) | Pruebas unitarias y de extremo a extremo (E2E). |
| [`specs/`](specs/) | Línea base, arquitectura, propuestas y roadmap. |

### Desarrollo y roadmap

El proyecto sigue un flujo de **desarrollo guiado por especificaciones (SDD)**: primero se define qué debe cambiar y cómo comprobarlo; después se implementa y valida. La [constitución](specs/constitution.md) recoge los principios del proyecto.

Aplicamos **KISS** para elegir la solución más simple que cumpla la spec y **TDD** para desarrollar comportamientos y correcciones con pruebas primero.

El [roadmap](specs/roadmap.md) establece la estructura y las pruebas como base para el refactor del núcleo y el rediseño de la interfaz, los sprites, las animaciones y el sonido. Después propone corregir errores de partida, mejorar los controles, incorporar pausa, reintento y control de audio, y optimizar el rendimiento a partir de mediciones.

Para proponer un cambio, consulta la [guía SDD](specs/README.md) y usa la [plantilla de especificación](specs/template.md). La [línea base del producto](specs/product.md) y el [mapa de arquitectura](specs/architecture.md) describen el estado actual.

### Ejecutar las pruebas

Usa Node.js 22.13+ (rama 22) o Node.js 24+, y la versión de [pnpm](https://pnpm.io/installation) fijada en `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm run lint
pnpm test
```

Usa `pnpm run test:unit` para las pruebas de reglas con Vitest y `pnpm run test:e2e` para las pruebas de navegador con Playwright.

### Despliegue

El [workflow de GitHub Actions](.github/workflows/pages.yml) comprueba los pull requests a `main` y despliega en GitHub Pages solo después de que pasen el lint y las pruebas de un push a `main`. En **Settings → Pages → Source** debe estar seleccionado **GitHub Actions** para evitar que la publicación directa desde la rama se salte las comprobaciones.

### Créditos

Creado por Miguel García y Pedro Suárez.

## English

A browser arcade game where you guide Little Red Riding Hood through a forest at night. Dodge ghosts, boxes, and apples, collect coins, and try to survive long enough to beat your score.

### Play locally

1. Clone or download this repository.
2. Open [`index.html`](index.html) in a desktop browser.
3. Select **Play!** to start a run.

The game uses HTML, CSS, JavaScript, and Canvas 2D. There are no packages to install or build steps to run.

| Key | Action |
| --- | --- |
| Space | Fly |
| Down Arrow | Fall faster |

You start with three lives. Ghosts and boxes cost you lives, and apples can end the run. If you have fewer than three lives and at least three coins, the game trades your coins for one life.

### Project structure

| Path | Contents |
| --- | --- |
| [`index.html`](index.html) | Start screen and game canvas. |
| [`src/game/`](src/game/) | Browser-independent timing, movement, collision, and coin redemption rules. |
| [`src/browser/`](src/browser/) | Startup, game loop, Canvas, input, audio, and interface styles. |
| [`img/`](img/) and [`sound/`](sound/) | Sprites, backgrounds, music, and sound effects. |
| [`tests/`](tests/) | Unit and end-to-end (E2E) tests. |
| [`specs/`](specs/) | Product baseline, architecture, proposals, and roadmap. |

### Development and roadmap

The project follows **Specification-Driven Development (SDD)**: define what should change and how to verify it, then implement and validate it. The [constitution](specs/constitution.md) describes the project's working principles.

We follow **KISS** by choosing the simplest solution that meets the spec, and **TDD** by writing tests before implementing behavior changes or bug fixes.

The [roadmap](specs/roadmap.md) establishes the project layout and tests as the foundation for a core refactor and an overhaul of the UI, sprites, animations, and sound. Later proposals cover gameplay bug fixes, improved controls, pause and retry, audio controls, and profiling-driven performance improvements.

To propose a change, see the [SDD guide](specs/README.md) and use the [specification template](specs/template.md). The [product baseline](specs/product.md) and [architecture map](specs/architecture.md) describe the current project.

### Run the tests

Use Node.js 22.13+ (on the 22 release line) or Node.js 24+, and the [pnpm](https://pnpm.io/installation) version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm run lint
pnpm test
```

Use `pnpm run test:unit` for game rule tests with Vitest or `pnpm run test:e2e` for browser tests with Playwright.

### Deployment

The [GitHub Actions workflow](.github/workflows/pages.yml) checks pull requests to `main` and deploys to GitHub Pages only after lint and tests pass on a push to `main`. Set **Settings → Pages → Source** to **GitHub Actions** so publishing directly from the branch cannot bypass the checks.

### Credits

Created by Miguel García and Pedro Suárez.
