# 001 · Core game refactor

**Status:** Proposed

## Problem and goal

`js/app.js` handles timing, state, spawning, collisions, and drawing. `js/player.js` mixes movement with keyboard events. Separate these responsibilities so gameplay can be checked step by step and the interface can change independently of game rules.

## Scope and requirements

- **REQ-01:** separate simulation updates from rendering, and isolate game state and browser input. A tick must be verifiable with controlled inputs and spawns without drawing.
- **REQ-02:** preserve startup through `index.html`, assets, operation order and cadence, controls, and current rules in the parity scenarios. Document existing bugs separately.
- **Out of scope:** visual and audio changes, physics tuning, timing changes, and fixes covered by [003](003-bugs-de-partida.md).

## Acceptance criteria

- **AC-01 → REQ-01:** starting from the same state and running the same inputs and spawns for the same number of ticks produces the same lives, coins, score, and positions with or without drawing. Move background scrolling into the simulation while preserving its observable cadence.
- **AC-02 → REQ-02:** before and after the refactor, **Play!** starts the run, Space and Down Arrow trigger the same actions, and the same controlled sequence produces matching counters, spawns, and single-entity collisions.

## Tasks and verification

1. Record the current tick order and capture repeatable baseline scenarios for startup, flight, descent, a coin pickup, and a collision.
2. Separate state, update, rendering, and input while preserving static startup.
3. Repeat the scenarios and capture a performance reference following [006](006-rendimiento.md).

**Open decision:** keep classic scripts for this delivery or propose a switch to modules after checking how the game is opened today.

**Result:** Pending implementation and verification.
