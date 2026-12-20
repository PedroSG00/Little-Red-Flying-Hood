# Current architecture

**Status:** Current structure after the [project foundation](changes/007-project-foundation/spec.md).

## Repository map

| Path | Responsibility |
| --- | --- |
| `index.html` | Start screen, canvas, and script loading order. |
| `src/game/rules.js` | Browser-independent tick, vertical movement, hitbox, and redemption rules. |
| `src/browser/main.js` | Connects the start button to `app.init()`. |
| `src/browser/app.js` | Global `app`: timer, run state, spawning, collision effects, HUD, and game over. |
| `src/browser/entities/` | Player, background, ghosts, boxes, coins, and apples. Existing classes still combine some state and drawing. |
| `src/browser/styles.css` | Start screen styling, font, background, and visibility classes. |
| `img/`, `sound/` | Sprites, backgrounds, icons, music, and sound effects. |
| `tests/unit/`, `tests/e2e/` | Node unit tests and Chromium tests through the public entry point. |

## Runtime

`index.html` loads classic scripts in explicit order: rules, entity classes, app, then startup. `app.js` instantiates the classes; `main.js` wires up the start button. Production does not need a package loader or bundler. Node tests use the same exported rules that the game uses.

On start, the canvas takes the window dimensions. `app.start()` runs the loop via `setInterval`; each tick updates entities, checks collisions, and draws the state. Entities receive the canvas context, dimensions, and speed.

## Constraints for changes

- Specify migrations that change global names, script order, or how the game loads.
- Keep the runtime free of package dependencies and build steps unless a spec justifies otherwise.
- Define rules and edge cases before changing physics, collisions, scoring, or timing.
- Define start, active play, end, and restart explicitly when changing the run lifecycle.
- For visual changes, account for canvas dimensions and the distinction between sprite and hitbox dimensions.
- Provide repeatable manual checks where automated verification is unavailable.

Update this map when a validated spec changes responsibilities, dependencies, execution order, or rendering.
