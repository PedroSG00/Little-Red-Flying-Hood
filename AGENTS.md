# Project working guide

## Specification-Driven Development (SDD)

This repository uses a lightweight SDD workflow. Specify each change before implementing it.

1. Read `specs/README.md`, `specs/product.md`, and `specs/architecture.md` before proposing a change.
2. For a feature or fix, create a spec in `specs/changes/` using `specs/template.md`. Small fixes can use a short spec that covers current behavior, expected behavior, and verifiable acceptance criteria.
3. Identify scope, requirements, edge cases, tasks, and verification steps. Record open decisions explicitly.
4. Implement only what the spec covers. If the scope changes, update the spec first.
5. Run the checks in the spec and record the results. The project currently has no configured test, lint, or build commands.
6. Update reference documentation when the current behavior or architecture changes.

## Project conventions

- Keep the game static and dependency-free unless an approved spec justifies a change.
- Work within the existing HTML, CSS, JavaScript, and asset structure.
- Keep current behavior and future requirements distinct. `specs/product.md` describes observed behavior.
- Turn backlog observations into specs before implementing them.
- Maintain the root `README.md` in Spanish and English. Write internal Markdown documentation in English.
