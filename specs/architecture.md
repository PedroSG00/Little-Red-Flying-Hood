# Current architecture

**Status:** Current structure after the [core refactor](changes/001-core-refactor/spec.md).

## Repository map

| Path | Responsibility |
| --- | --- |
| `index.html` | Start screen, canvas, and script loading order. |
| `src/game/rules.js` | Browser-independent tick, vertical movement, hitbox, and redemption rules. |
| `src/game/simulation.js` | Plain run state, input actions, tick order, spawns, contacts, display frames, and ordered game effects. |
| `src/browser/main.js` | Connects the start button to `app.init()`. |
| `src/browser/app.js` | Sets up the canvas, handles keyboard events and scheduling, and dispatches audio and game-over effects. |
| `src/browser/renderer.js` | Draws the background, HUD, player, entities, and game-over text without changing run state. |
| `src/browser/styles.css` | Start screen styling, font, background, and visibility classes. |
| `img/`, `sound/` | Sprites, backgrounds, icons, music, and sound effects. |
| `tests/unit/`, `tests/e2e/` | Vitest rule tests in Node and Playwright Chromium tests through the public entry point. |

## Runtime

`index.html` loads classic scripts in explicit order: rules, simulation, renderer, app, then startup. Production does not need a package loader or bundler. Node tests use the same rules and simulation entry points as the browser.

On start, the canvas takes the window dimensions. Browser key events apply discrete actions to the run between ticks. The `setInterval` loop passes the run and its random source to `stepRun`, plays contact and redemption cues, draws the frame, and then handles game over if requested. The simulation stores the display values the renderer should show before advancing the background and animation values for the next tick.

## Constraints for changes

- Specify migrations that change global names, script order, or how the game loads.
- Keep the runtime free of package dependencies and build steps unless a spec justifies otherwise.
- Define rules and edge cases before changing physics, collisions, scoring, or timing.
- Define start, active play, end, and restart explicitly when changing the run lifecycle.
- For visual changes, account for canvas dimensions and the distinction between sprite and hitbox dimensions.
- Provide repeatable manual checks where automated verification is unavailable.

Update this map when a validated spec changes responsibilities, dependencies, execution order, or rendering.
