# 001 — Core Game Refactor — Tasks

Follow the [technical plan](plan.md) and use the [spec](spec.md) as the acceptance source. Complete baseline capture before changing production code. Check off acceptance tasks only after recording the evidence.

## A. Characterize the baseline

- [x] **T01 — Prepare the baseline.** Inspect `0f734a8` in an isolated checkout. Run `pnpm test` in the current checkout. Record both revisions, browser version, viewport, controlled random values or placements, and the ordered key events for each scenario.
- [x] **T02 — Capture startup and pacing (AC-02, AC-03).** Record tick 0, the first 1,200 ticks or more, and snapshots at every spawn and speed change. Record spawn order, initial and first-tick positions, score increments, and trajectories for Space, Down Arrow, repeats, and releases.
- [x] **T03 — Capture contacts and presentation (AC-04, AC-05).** From fresh runs, record before-and-after snapshots and audio cues for ghost, box, coin, and redemption cases. Capture visible frames across background wrap and standing-to-flight transitions. Record the first game-over tick, browser effects, final score, and reload for an isolated apple collision without redeemable coins.
- [x] **T04 — Capture the initial performance reference for 006.** Run three passes in a normal scenario and three with several entities in play. Record device, browser, viewport, inputs, warm-up, and duration. Record median and p95 frame time, HUD allocations, and coin–ghost check counts.

## B. Extract the simulation

- [x] **T05 — Establish characterization and Red checks (AC-01–AC-05).** Capture the legacy behavior before moving its code and confirm the new headless suite fails before implementing the simulation. Check draw independence through the integrated browser renderer.
- [x] **T06 — Implement the headless tick (AC-01, AC-03, AC-04).** Reuse `src/game/rules.js`. Move initialization, spawning, movement, cleanup, contacts, and coin conversion to browser-independent state transitions. Preserve the baseline order and expose ordered effects. Run the focused checks through Green and refactor.
- [x] **T07 — Separate animation advance from drawing (AC-01, AC-05).** Advance background and animation state in controlled updates. Preserve the visible pre-advance offset and frames, including initialization, wrapping, and the death animation.

## C. Integrate the browser

- [x] **T08 — Connect keyboard input (AC-02).** Translate Space and Down Arrow into explicit game actions at their existing point between ticks. Verify repeated `keydown` events apply one impulse each and key releases do not change game state.
- [x] **T09 — Connect read-only rendering and effects (AC-01, AC-02, AC-05).** Wire the scheduler, renderer, audio cues, and game-over flow through `src/browser/app.js`. Preserve draw-before-game-over ordering and the existing interval. Update the classic script order in `index.html` as needed, then verify it opens directly.

## D. Validate and document

- [x] **T10 — Verify parity (AC-01–AC-05).** Replay controlled baseline scenarios. Compare runs with no draws, one draw per tick, and repeated or skipped draws. Verify startup, input, pacing, isolated contacts, visible frames, and the game-over handoff against the acceptance matrix.
- [x] **T11 — Run final checks.** Run `pnpm test` and `pnpm run lint`. Open `index.html` directly in headed Chromium and verify the HUD, controls, media playback, game-over score, and return flow.
- [x] **T12 — Record results.** Update `specs/architecture.md` and the result section of 001 with acceptance evidence, test commands and results, Red–Green–Refactor evidence, and deviations. Link any pre-existing gameplay defects to 003 and make the initial profile available to 006. Mark 001 validated only once its acceptance criteria are verified.
