# Current architecture

**Status:** Initial description based on source review.

## Repository map

| Path | Responsibility |
| --- | --- |
| `index.html` | Start screen, canvas, and script loading order. |
| `styles/styles.css` | Start screen styling, font, background, and visibility classes. |
| `js/index.js` | Connects the start button to `app.init()`. |
| `js/app.js` | Global `app` object: configuration, game loop, HUD, entities, collisions, and game over. |
| `js/player.js` | `Player`: state, keyboard input, movement, and animation. |
| `js/background.js` | `Background`: drawing and scrolling the background. |
| `js/ghost.js` | `Obstacles`: ghost spawning, drawing, and movement. |
| `js/floor.js` | `Boxes`: box drawing and movement. |
| `js/coins.js` | `Coins`: coin drawing, animation, and movement. |
| `js/powerDown.js` | `PowerDown`: apple drawing and movement. |
| `img/`, `sound/` | Sprites, backgrounds, icons, music, and sound effects. |

## Runtime

`index.html` loads classic scripts in explicit order. `app.js` instantiates the classes; `index.js` wires up the start button. The project relies on global names and script order and has no module system, bundler, or separation between game rules and presentation.

On start, the canvas takes the window dimensions. `app.start()` runs the loop via `setInterval`; each tick updates entities, checks collisions, and draws the state. Entities receive the canvas context, dimensions, and speed.

## Constraints for changes

- Specify migrations that change global names, script order, or how the game loads.
- Keep the project dependency-free and build-free unless a spec justifies otherwise.
- Define rules and edge cases before changing physics, collisions, scoring, or timing.
- Define start, active play, end, and restart explicitly when changing the run lifecycle.
- For visual changes, account for canvas dimensions and the distinction between sprite and hitbox dimensions.
- Provide repeatable manual checks where automated verification is unavailable.

Update this map when a validated spec changes responsibilities, dependencies, execution order, or rendering.
