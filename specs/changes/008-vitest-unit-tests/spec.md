# 008 · Vitest unit tests

**Status:** Validated

## Current and expected behavior

`pnpm run test:unit` currently runs the game rule tests with Node's built-in runner. Switch the existing suite to Vitest as a development dependency, preserving its assertions and keeping `pnpm run test:unit` and `pnpm test` as the entry points.

Playwright continues to run the browser suite separately. The game still opens directly from `index.html` with classic scripts and no runtime dependencies or build step.

## Acceptance criteria

- **AC-01:** `pnpm run test:unit` runs all six rule tests with Vitest and does not discover the Playwright suite.
- **AC-02:** A single rule test can be selected by name; document the working command in `AGENTS.md`.
- **AC-03:** `pnpm test` runs both suites, `pnpm run lint` passes, and the checked-in lockfile supports a frozen install.

## Tasks and verification

1. Run the existing suite to characterize the baseline.
2. Pin Vitest as a development dependency and migrate unit test registration, keeping the rule sources and assertions intact.
3. Run the full and filtered test commands, lint, and a frozen install. Update the bilingual README and architecture notes, then record results.

## Result

- **Baseline:** all six rule tests passed under the original Node runner before migration.
- **AC-01:** `pnpm test` ran the six rule tests with Vitest 5.1.2 and then ran the two Playwright tests separately; all eight passed. The rule assertions and production source stayed unchanged.
- **AC-02:** `pnpm run test:unit -t "hitboxes"` passed one test and skipped the other five.
- **AC-03:** `pnpm test`, `pnpm run lint`, and `pnpm install --frozen-lockfile` all passed.
