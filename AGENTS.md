# Project working guide

## Specification-Driven Development (SDD)

This repository uses a lightweight SDD workflow. Specify each change before implementing it.

1. Read `specs/constitution.md`, `specs/README.md`, `specs/product.md`, and `specs/architecture.md` before proposing a change.
2. For a feature or fix, create `specs/changes/<id>-<english-slug>/spec.md` using `specs/template.md`. Small fixes can use a short spec that covers current behavior, expected behavior, and verifiable acceptance criteria.
3. Identify scope, requirements, edge cases, tasks, and verification steps. Record open decisions explicitly.
4. Implement only what the spec covers. Use the simplest design that satisfies it (KISS). For new behavior and bug fixes, follow Red–Green–Refactor. Capture existing behavior before refactoring.
5. Run the checks in the spec and record the results.
6. Update reference documentation when the current behavior or architecture changes.

## Project conventions

- Keep the game static and free of runtime package dependencies unless a reviewed spec justifies a change.
- Put game rules in `src/game/` and browser code in `src/browser/`.
- Keep current behavior and future requirements distinct. `specs/product.md` describes observed behavior.
- Turn backlog observations into specs before implementing them.
- Maintain the root `README.md` in Spanish and English. Write internal Markdown documentation in English.

## Developer commands

- Install: `pnpm install --frozen-lockfile`, then `pnpm exec playwright install chromium`. Use the pnpm version pinned in `package.json`.
- Play locally: open `index.html` directly in a desktop browser. There is no dev server or build step.
- All tests: `pnpm test`.
- Unit tests: `pnpm run test:unit`. One case: `pnpm exec node --test --test-name-pattern "hitboxes" tests/unit/rules.test.js`.
- Browser tests: `pnpm run test:e2e`. One case: `pnpm run test:e2e --grep "Space moves"`.
- JavaScript lint: `pnpm run lint`. No typecheck command is configured.
