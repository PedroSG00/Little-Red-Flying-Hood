# 001 · Core game refactor

**Status:** Validated · **Baseline:** `0f734a8` · **Related:** [Plan](plan.md), [tasks](tasks.md), [roadmap](../../roadmap.md), [architecture](../../architecture.md) · **Builds on:** [007](../007-project-foundation/spec.md)

## Problem and goal

`src/browser/app.js` coordinates timing, state, spawning, collisions, drawing, and audio. `src/browser/entities/player.js` handles both movement and browser input. Drawing also advances the background and sprite animations; some constructors draw and move entities before their first regular tick. Build on the pure rules introduced by 007 to separate the remaining state and browser behavior.

Separate the simulation, rendering, and browser input so a run can be stepped and verified independently, and the restyle can change how a run is presented without modifying its rules.

## Scope and requirements

- **REQ-01 — Steppable simulation:** advance one tick from explicit run state and controlled inputs and spawn randomness without requiring a DOM, Canvas context, asset loads, audio playback, or a real timer.
- **REQ-02 — Read-only rendering:** draw from state without advancing positions, sprite frames, timers, or game counters. Drawing twice or skipping a draw must not change later simulation results.
- **REQ-03 — Existing entry point and input:** keep `index.html` directly playable, with classic scripts and no build step. Preserve **Play!**, the visible HUD, the current assets, and the actions triggered by Space and Down Arrow, including the effect of repeated `keydown` events. Browser listeners translate input into game actions; the simulation does not register listeners.
- **REQ-04 — Gameplay parity:** keep the existing interval cadence and observable ordering of gameplay updates. Preserve movement, spawn timing, scoring, coin conversion, and single-entity collisions in the baseline scenarios. Keep the existing browser-facing game-over path and audio cues; changes to their triggers or lifecycle belong to [003](../003-gameplay-bug-fixes/spec.md).
- **Out of scope:** the visual and audio restyle, new controls, physics or difficulty tuning, bug fixes, retry, pause, and loop scheduling or performance changes. The performance work in this spec is limited to capturing a reference.

## Baseline to characterize

The following details come from source review. Capture their observable behavior before implementation rather than assuming that every intended rule matches what the game does.

| Area | Current code path to preserve in the parity scenarios |
| --- | --- |
| Startup and timing | **Play!** reveals the canvas and starts the run with three lives, zero coins, and zero score. The loop is scheduled at `1000 / 60` ms; score increases on every tenth tick. |
| Spawn and movement | Spawns are evaluated after the score and speed update, followed by off-screen cleanup and movement. First scheduled spawns are ghost at tick 175, coin at 324, apple at 463, and box at 553. Check spawn positions after the first tick of motion; constructor motion and the regular movement pass can both affect them. Capture later spawn and speed behavior as well: the ghost and box divisor adjustments are currently local to a tick. |
| Input and collisions | Space and Down Arrow apply impulses on `keydown`. Checks run in the order ghost, coin, box, apple, then coin-to-life conversion. Preserve safe, isolated baseline cases and record known collision defects separately. |
| Presentation and end | The current draw methods display the existing background offset and sprite frame before advancing them. Preserve which offset and frame are visible on each tick, including background wrap. The game-over check follows the regular draw and the conversion check; preserve the order of browser-facing effects in the captured end-of-run case. |

## Technical approach

- Keep browser startup, interval scheduling, keyboard event handling, drawing, and audio playback at the boundary. Keep game rules and state transitions together behind a callable tick.
- Supply controlled spawns or a reproducible random sequence in verification; normal gameplay should keep its random behavior. Apply keyboard actions at the same observable point relative to ticks as before.
- Move background and animation progression out of draw calls. If the legacy draw observes a value before it advances, expose the corresponding frame for rendering rather than shifting the visible animation by one tick.
- Retain the classic script entry point for this change. A migration to modules would be a separate proposal if needed.

## Acceptance criteria

- **AC-01 → REQ-01/02 — Headless and render parity:** given the same initial state, inputs, and spawns, compare a run without drawing to one drawn once per tick and one with repeated and skipped draws. At the same tick, lives, coins, score, entity positions, player velocity, background offset, and animation state match. A draw between ticks leaves simulation state unchanged.
- **AC-02 → REQ-03 — Browser startup and input:** open `index.html` directly in a desktop browser and select **Play!**. The canvas, HUD, and music still start as before. Compare the trajectory for a single Space press, a single Down Arrow press, and a sequence with repeated `keydown` events and key releases. The same events delivered at the same tick boundaries produce matching positions and velocities.
- **AC-03 → REQ-04 — Pacing and spawn order:** with controlled randomness and entities positioned to avoid contact, compare at least the first 1,200 ticks. Spawn type, tick, initial movement, score increments, and speed changes match the baseline, including later ghost and box spawns.
- **AC-04 → REQ-04 — Isolated contacts:** compare one ghost hit, one box hit, one coin pickup, and a pickup that raises the coin counter to three while below full health. Compare lives, coin count, remaining entities, and the cue triggered. Exercise each case from a fresh state.
- **AC-05 → REQ-02/04 — Visible frames and game-over handoff:** compare drawn frames across a background wrap and standing-to-flight transitions. In an isolated apple collision with no redeemable coins, compare the tick of the first game-over trigger and verify that the browser still presents a final score and returns through the existing flow. Record any pre-existing issue separately.

## Tasks

1. Capture the baseline below and document expected values and any deviations from the source review.
2. Isolate the simulation tick, input actions, and externally visible effects while keeping the browser entry point.
3. Move animation and background progression into controlled updates and make rendering read-only.
4. Repeat the parity scenarios, run the browser smoke check, and capture the initial performance reference for [006](../006-performance/spec.md).
5. Update [the architecture map](../../architecture.md) after validation.

## Verification

1. On the baseline revision, start from a fresh page for each scenario. Record the viewport, browser, random values or placement, and ordered key events with their tick boundaries.
2. Use a controlled stepping check to record snapshots at tick 0, on every spawn and speed change in the pacing scenario, and immediately before and after each scripted collision. Compare them on the refactored version with the same setup.
3. Check rendering independence and compare visible animation and background frames separately from simulation snapshots.
4. Run the direct-open browser scenario through game over. Record the observed results by acceptance ID, any deviations, and the performance reference conditions.

## Risks and open decisions

- Constructor movement, render-time state changes, or moving keyboard handling to tick boundaries can introduce one-tick shifts. Capture those boundaries before extracting logic.
- Collision and game-over defects can make some scenarios unstable. Record minimal isolated cases here and link multi-contact or repeated game-over failures to [003](../003-gameplay-bug-fixes/spec.md).

## Result

### Baseline and acceptance evidence

The historical revision `0f734a8` was opened directly from a detached checkout. Before production edits, the current tree (`051b273` plus the Vitest migration) passed six rule tests and two browser tests. Controlled captures used Chromium `161.0.8219.4`, viewport `1280 × 720`, and a fresh page for each case.

| Criterion | Observed result |
|---|---|
| AC-01 | The Node suite loaded the simulation without browser objects. A 650-tick Chromium comparison found identical states with zero draws, one draw per tick, and alternating skipped and double draws. Individual draw calls left the state unchanged. |
| AC-02 | The direct-open game showed the menu, canvas, and HUD; keyboard controls and background music worked in headed Chromium. All 20 baseline keyboard snapshots matched position, vertical velocity, and visible player frames. The sequence used Space down before tick 1 and up before 2; Down Arrow down before 4 and up before 5; Space down and repeat before 8, repeat before 9, and up before 10. |
| AC-03 | All 1,200 pacing snapshots matched, including every spawn, first-tick position, and speed change. Random values were fixed at zero; player `x` was set to `−1000` to prevent contacts. Tick 0 started at three lives, zero coins, score zero, player `y = 570` and vertical velocity `6`; tick 1,200 ended at score 120. Ghost, coin, apple, and box first appeared at ticks 175, 324, 463, and 553; speed changed at ticks 176, 351, 526, 701, 876, and 1051. |
| AC-04 | Contacts used one entity at `x = 320`, `y = 570` immediately before tick 1. Ghost and box each left the entity in play and reduced lives from 3 to 2 with the hurt cue. A coin was removed and raised the counter to 1 with the coin cue. Starting at two lives and two coins, a pickup removed the coin, restored the third life, cleared the counter, and played the coin and redemption cues in order. |
| AC-05 | Visible background offsets on ticks 640–642 were `−1278`, `−1280`, and `−2`; standing and flight frames matched the baseline snapshots. An isolated apple with no redeemable coins removed the apple, set lives to zero, played the hurt cue, paused the music, and requested game over on tick 1. The delayed score and game-over text then appeared, and the menu returned via reload in headed Chromium. The score continues changing before the delayed presentation, as it did in the baseline. |

### Initial performance reference for 006

Measured the historical baseline in headless Chromium `161.0.8219.4` on Windows 11 Pro (Intel Core i9-9900K) at `1280 × 720`. There were no keyboard inputs and spawn random values were zero. Each pass used a fresh page, a 60-tick warm-up (about one second), and 300 measured ticks (about five seconds) with the real `1000 / 60` ms interval. The crowded scenario seeded six ghosts and six coins after startup, each at `x = 1150 + 35 × index`, with ghost `y = 100` and coin `y = 310`. Audio was stubbed and the external font request was blocked.

Frame interval measures the time between game callbacks; callback work measures synchronous update and drawing, including instrumentation. Neither measures compositor presentation. HUD allocations count image instances created in HUD drawing; coin–ghost checks count pair visits during the collision pass.

| Scenario | Pass | Frame interval median / p95 (ms) | Callback work median / p95 (ms) | HUD images | Coin–ghost checks |
|---|---:|---:|---:|---:|---:|
| Normal | 1 | 16.0 / 18.0 | 0.7 / 2.9 | 600 | 48 |
| Normal | 2 | 16.0 / 18.2 | 0.7 / 3.2 | 600 | 48 |
| Normal | 3 | 16.0 / 17.7 | 0.7 / 2.0 | 600 | 48 |
| Crowded | 1 | 16.0 / 17.7 | 0.8 / 2.6 | 600 | 75,402 |
| Crowded | 2 | 16.1 / 17.3 | 0.7 / 1.5 | 600 | 75,402 |
| Crowded | 3 | 16.0 / 17.6 | 0.6 / 1.4 | 600 | 75,402 |

### Verification and deviations

- **Red–Green–Refactor:** the new headless suite failed before implementation because `src/game/simulation.js` did not exist. All nine unit cases passed once the simulation was extracted; the combined suite stayed green after browser integration and cleanup.
- **Checks performed:** `pnpm test` (9 unit, 4 browser), `pnpm run lint`, `git diff --check`, the historical snapshot comparison, and a headed Chromium smoke run against both revisions. The smoke run confirmed media playback events for music, hurt, and game over.
- **Implementation detail:** `app.js` maps keyboard events directly to simulation actions. It did not need a separate input module. Entity rendering now lives in `renderer.js`.
- **Pre-existing defects:** multi-contact removal and the repeated game-over scheduling/score behavior remain tracked in [003](../003-gameplay-bug-fixes/spec.md).
