# 001 — Core Game Refactor — Technical Plan

**Status:** Completed
**Source spec:** [001 · Core game refactor](spec.md) (Validated)
**Dependency:** [007 · Project foundation](../007-project-foundation/spec.md) (Validated)
**Execution checklist:** [tasks.md](tasks.md)

## 1. Objective and scope

Enable the game to step one tick at a time in Node using explicit run state, actions, and controlled spawn randomness. Make rendering read-only. Keep `index.html` directly playable with classic scripts, the **Play!** button, the existing HUD and assets, and the same keyboard and audio behavior.

Preserve the `1000 / 60` ms interval, tick ordering, movement, spawn timing, scoring, coin conversion, isolated collision results, and the existing game-over handoff. Preserve each Space or Down Arrow `keydown` impulse, including repeated events; releasing a key has no gameplay effect.

The restyle (002), gameplay fixes (003), control changes (004), pause and retry (005), and performance improvements (006) are outside scope. Capture the initial performance reference for 006 during this work.

## 2. Proposed module boundaries

| Path | Responsibility |
|---|---|
| `src/game/rules.js` | Reuse the existing timing, vertical motion, hitbox, and coin redemption rules. |
| `src/game/simulation.js` (proposed) | Initialize plain run state, apply explicit actions, and advance one tick with an injected random source. Expose ordered game effects for the browser to handle. Keep DOM, Canvas, images, audio, listeners, and timers outside this module. |
| `src/browser/app.js` | Keep startup, canvas sizing, scheduling, and browser effects here. Translate keyboard events into game actions at the same observable point between ticks. Extract a separate input module only if the adapter warrants it. |
| `src/browser/renderer.js` (proposed) | Draw the current render data with browser-owned assets. Reuse entity drawing code where useful and remove movement, input, and animation updates from drawing paths. |
| `index.html` | Load any new classic scripts in dependency order. Keep the existing entry point and resource paths. |

Run state contains dimensions, timing, counters, player and entity data, background offset, and animation state. The browser supplies ordinary randomness; verification supplies a reproducible sequence. Keep the display values used for a tick available separately from animation values that have already advanced for the following tick.

## 3. Behavior to preserve

1. Apply each keyboard impulse between ticks in event order, as in the existing browser flow.
2. Update timing, score, and speed. Evaluate spawns with the updated values and preserve random consumption order, constructor-era initial movement, and the regular movement pass.
3. Clean up off-screen entities, then move the player and entities.
4. Evaluate contacts in order: ghost, coin, box, apple. Apply coin conversion afterward. Preserve the order of the associated audio cues.
5. After contact and conversion processing, capture the background offset and sprite frames the regular draw would show, then advance animation and background state independently of the actual draw. Characterize startup and the death animation separately, where initialization and the game-over handoff have their own ordering.
6. Draw the regular frame before the browser game-over handoff. Preserve the first trigger, final score presentation, and reload behavior in the isolated apple scenario; record legacy defects separately for 003.

## 4. Execution order

Use [tasks.md](tasks.md) to track work. The phases are sequential: characterize the baseline, extract the simulation with test-first changes, integrate rendering and browser input, then verify and document the results.

Use the spec's reference revision `0f734a8` for characterization without moving the active checkout. Also run the current repository suites before editing production code: the historical reference predates the 007 tooling that the implementation builds on. Record any meaningful differences between those baselines before relying on them.

## 5. Acceptance and verification

| Criterion | Required evidence |
|---|---|
| **AC-01 — Headless and render parity** | For the same initial state, actions, and spawns, compare zero draws, one draw per tick, and repeated or skipped draws. Compare lives, coins, score, positions, player velocity, background offset, and animation state at matching ticks. Verify that drawing between ticks leaves simulation state unchanged. |
| **AC-02 — Browser startup and input** | Open `index.html` directly. Confirm **Play!**, canvas, HUD, and music. Compare player position and velocity for one Space press, one Down Arrow press, and a sequence of repeated `keydown` and release events delivered at matching tick boundaries. |
| **AC-03 — Pacing and spawn order** | Run at least 1,200 ticks with controlled randomness and no contacts. Compare spawn types and ticks, initial movement, score increments, and speed changes, including later ghost and box spawns. |
| **AC-04 — Isolated contacts** | Use a fresh state for each ghost hit, box hit, coin pickup, and pickup that brings the count to three below full health. Compare lives, coins, remaining entities, and cues. |
| **AC-05 — Visible frames and game-over handoff** | Compare background wrap and standing-to-flight frames. For an isolated apple collision with no redeemable coins, compare the first game-over tick, final score presentation, and reload flow. |

Run focused cases with `pnpm run test:unit` and `pnpm run test:e2e` during development. For final verification, run `pnpm test` and `pnpm run lint`, then manually open `index.html` in a desktop browser to verify controls, HUD, audible cues, score presentation, and return from game over. Record the observed results by acceptance ID.

## 6. Risks and open setup decisions

- **One-tick or one-frame drift:** record constructor movement, ordered keyboard events, and pre-advance draw values before extraction. Include background wrap and the death animation.
- **Unstable legacy contacts or game over:** start each isolated scenario fresh. Record multi-contact or repeated game-over defects for 003.
- **Comparable profiling:** fix the browser, device, viewport, input sequence, warm-up, and duration. Record the actual settings and random sequence in the baseline notes so 006 can reproduce the setup.
