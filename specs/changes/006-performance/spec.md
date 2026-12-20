# 006 · Performance and frame pacing

**Status:** Proposed · **Related:** OBS-06, OBS-08

## Problem and goal

The HUD creates new images every time it draws, and the coin–ghost check repeats inside the coin loop. Measure the impact and reduce redundant work while preserving validated rules.

## Scope and requirements

- **REQ-01:** capture an initial profile during [001](../001-core-refactor/spec.md) and a comparable baseline immediately before optimization. Record median and 95th-percentile frame times, allocations attributable to the HUD, and the number of coin–ghost checks.
- **REQ-02:** reuse HUD images across frames and avoid checking the same coin–ghost pair more than once per tick.
- **REQ-03:** preserve scoring, movement, collisions, and game states for the same inputs and spawns. Consider changing the loop scheduler only if measurements justify it and simulation parity can be verified.

## Acceptance criteria

- **AC-01 → REQ-01:** run three passes before and after for both a normal run and a run with several entities in play. Use the same browser, device, viewport, and input sequence. Record the duration and warm-up period.
- **AC-02 → REQ-02:** once assets load, HUD rendering creates no new images per frame and each coin–ghost pair is checked at most once per tick. The resulting 95th-percentile frame time meets the regression tolerance agreed from the baseline.
- **AC-03 → REQ-03:** observed game states match tick by tick before and after, including pickups, final score, pause, and retry.

## Tasks and verification

Profile startup and active play separately. Prioritize measured redundant work, repeat the captures, and attach before-and-after measurements and parity results.

**Open decision:** agree on the regression tolerance and 95th-percentile improvement target after measuring baseline variance and before optimizing.

**Result:** The [initial reference captured during 001](../001-core-refactor/spec.md#initial-performance-reference-for-006) is available. The fresh pre-optimization baseline and optimization results are pending.
