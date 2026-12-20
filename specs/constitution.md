# Project constitution

## 1. Specify observable changes first

Each change has its own English `spec.md` under `specs/changes/`. Define scope and acceptance criteria before implementation. Update the spec when scope changes and record actual verification results before marking it validated.

## 2. Keep the game easy to run

The root `index.html` must run directly in a desktop browser without a build or server. Keep test tooling out of the shipped game. New runtime dependencies or changes to the entry point require an explicit spec.

## 3. Keep it simple (KISS)

Choose the simplest design that meets the current acceptance criteria. Reuse an existing function or module when it already owns the behavior. Introduce a helper, dependency, or layer only when it solves a present problem and makes the change easier to understand or verify. Prefer clear names and straightforward control flow over clever shortcuts.

## 4. Keep rules independent of browser services

Place new gameplay rules in `src/game/` and keep DOM, Canvas, keyboard, timers, and audio at the browser boundary. Give pure rules explicit inputs and outputs. Move legacy logic incrementally and preserve observable behavior unless the spec calls for a change.

## 5. Develop test-first (TDD)

For new behavior and bug fixes, write the smallest automated test that expresses the expected result. Run it and confirm it fails for the intended reason (**Red**). Make the smallest production change that passes (**Green**), then simplify with the tests passing (**Refactor**). For behavior-preserving refactors, capture the existing behavior with characterization tests before moving code. Documentation-only changes and cases that require manual verification do not need manufactured failures; record the appropriate checks instead.

Use unit tests for rules and edge cases, and browser E2E tests for user-facing flows. Prefer deterministic inputs and controlled clocks over arbitrary delays. Run both suites before validating a change; document anything that still needs a manual check.

## 6. Maintain traceability

Keep the roadmap, architecture, and command documentation current. The root README is bilingual (Spanish and English); internal documentation is in English. Record and justify amendments to this constitution in the relevant change spec.
