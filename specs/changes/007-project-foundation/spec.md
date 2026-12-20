# 007 · Project structure and automated tests

**Status:** Validated · **Related:** [constitution](../../constitution.md), [001](../001-core-refactor/spec.md)

## Goal and scope

Establish a maintainable source layout and reproducible unit and browser tests. Put browser scripts and styles in `src/browser/`, extract the first browser-independent rules into `src/game/`, and keep `index.html`, `img/`, and `sound/` at their existing public paths.

This delivery covers the testable rules and project layout. Splitting the full simulation, render-time animation, and game-over lifecycle remains part of [001](../001-core-refactor/spec.md) or the later specs that own those behaviors.

## Requirements and acceptance criteria

- **REQ-01 — Governance and layout.** Document the constitution, source layout, test commands, and roadmap dependency. **AC-01:** the root README and internal guides point to the working entry point, constitution, and tests; production scripts and styles live under `src/`.
- **REQ-02 — Testable game rules.** Extract tick scheduling, player movement, hitbox overlap, and coin redemption without changing their rules. **AC-02:** unit tests verify first and later spawns, scoring, speed changes, vertical movement, hitbox boundaries, and conversion thresholds without a DOM.
- **REQ-03 — Real browser coverage.** Keep the game usable by opening `index.html` directly. **AC-03:** Chromium opens that file, users can start from the menu, the HUD draws the initial lives and score, and the score advances. Space and Down Arrow change the player's visible movement. The main flow has no uncaught application errors.
- **REQ-04 — Reproducible tooling.** **AC-04:** a clean `npm ci` followed by installing Chromium allows `npm test` to run both suites from the repository root.
- **REQ-05 — KISS and test-first development.** Make simplicity and TDD explicit project rules and demonstrate them on the coin-redemption rule. **AC-05:** first write and run unit tests for the full outcome, then move that outcome into the existing rules file and run the suites again. A successful redemption grants one life and clears the whole coin counter; insufficient coins or full health leave the state unchanged. Keep the existing browser trigger and audio cue.

## Verification plan

Run `npm ci`, `npx playwright install chromium`, and `npm test`. Compare extracted rules against representative values from the original source. Check Markdown links and confirm the E2E suite opens the root file directly. Record the results here.

## Result

- **AC-01:** checked the Markdown links, entry-point resource paths, and whitespace.
- **AC-02:** five unit tests passed, including a 1,200-tick check for the original spawn cadence and speed changes.
- **AC-03:** both Chromium tests passed against the local `index.html`. Both passed again over three repetitions per test with `npm run test:e2e -- --repeat-each=3`.
- **AC-04:** installed Chromium, ran `npm ci`, and passed both suites through `npm test` on Windows with Node.js 26.12.0.
- **AC-05:** updated the constitution and spec workflow to require KISS and test-first development. In the Red run, both new redemption tests failed because the pure rule did not yet expose the outcome. Replaced the predicate with the complete rule in the same file, keeping the browser's audio cue on successful redemption. The Green run of `npm test` passed all six unit tests and both E2E tests.
