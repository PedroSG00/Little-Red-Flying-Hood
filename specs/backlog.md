# Observations and risks to specify

**Status:** Findings from source review, with provisional priorities.

| ID | Priority | Observation | References |
| --- | --- | --- | --- |
| OBS-01 | High | The loop calls `setInterval` without retaining the handle. `gameOver()` calls `clearInterval(1)` and can run on multiple ticks while lives are zero. Define and verify the end-of-run behavior, audio, and reload. | `src/browser/app.js`: `start()`, `gameOver()` |
| OBS-02 | High | Coin and `PowerDown` collision handlers call `splice(element[index], 1)` even though `element` is an entity. This can remove the wrong entry. The handlers also mutate collections while iterating over them. | `src/browser/app.js`: `coinColissions()`, `powerDownColissions()` |
| OBS-03 | Medium | Keyboard listeners compare `pressed` with `=== true` or `=== false` instead of updating it. Actions run directly on `keydown`; decide between discrete impulses and sustained input. | `src/browser/entities/player.js`: `setListeners()` |
| OBS-04 | Medium | The game reads canvas dimensions at startup and does not handle later window resizing or orientation changes. Define the desired behavior separately. | `src/browser/app.js`: `setDimensions()` |
| OBS-05 | Medium | The player sprite is drawn at 100×100 while its declared hitbox is 50×50. Agree on the intended collision area. | `src/browser/entities/player.js`: `cardPlayer`, `drawPlayer()` |
| OBS-06 | Low | The HUD creates life and coin images on every draw. Review asset loading and rendering costs. | `src/browser/app.js`: `drawLifes()`, `drawCoinsCounter()` |
| OBS-07 | High | Multiple hits can reduce lives below zero, but game over checks only for zero. Coin conversion also runs before the check and can restore a life on the same tick. | `src/browser/app.js`: `start()`, `obstacleColissions()`, `boxColissions()`, `coinsToLifeConverter()` |
| OBS-08 | Medium | The full coin–ghost check runs inside another coin iteration, potentially repeating the same checks within a tick. | `src/browser/app.js`: `coinColissions()` |

## Roadmap coverage

The [roadmap](roadmap.md) starts with the refactor and visual and audio restyle. Spec 003 covers OBS-01, OBS-02, and OBS-07; 004 covers OBS-03; and 006 covers OBS-06 and OBS-08. The restyle covers interface readability in different window sizes and sprite readability in play. Resizing the playfield (OBS-04) and changing hitbox geometry (OBS-05) are separate decisions.

Before implementing an observation, create a spec in `changes/`, reproduce the issue where possible, and define the expected outcome with acceptance criteria.
