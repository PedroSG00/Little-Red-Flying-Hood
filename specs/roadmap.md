# Specification roadmap

Each spec records its own status. The order reflects delivery dependencies. Use the [product baseline](product.md) and [technical backlog](backlog.md) to identify and reproduce the relevant scenarios before implementation.

| Phase | Spec | Deliverable | Dependencies |
| --- | --- | --- | --- |
| 1 · Foundations and presentation | [007 · Project foundation](changes/007-project-foundation/spec.md) | Establish the constitution, source layout, and unit and browser test suites. | None. |
| 1 · Foundations and presentation | [001 · Core refactor](changes/001-core-refactor/spec.md) | Separate simulation, rendering, and input, with behavior parity checks. | Builds on 007. |
| 1 · Foundations and presentation | [002 · Visual and audio restyle](changes/002-visual-and-audio-restyle/spec.md) | Refresh the menu, HUD, and game-over screen; improve gameplay sprites, animations, background music, and sound effects. | Art and sound exploration can run alongside 001; integration follows the refactor. |
| 2 · Stability | [003 · Gameplay bug fixes](changes/003-gameplay-bug-fixes/spec.md) | End each run once and fix collision tracking. | 001. If the game-over bug blocks validation of 002, finish 003 before closing 002. |
| 3 · Playability | [004 · Controls](changes/004-flight-controls/spec.md) | Make keyboard flight and descent predictable. | 001 and 003. |
| 3 · Playability | [005 · Quality of life](changes/005-quality-of-life/spec.md) | Add pause, retry without reloading, and mute controls. | 002, 003, and 004. |
| 4 · Performance | [006 · Performance](changes/006-performance/spec.md) | Measure and reduce work per frame while preserving agreed rules. | Capture initial measurements during 001; optimize and compare against a fresh baseline after 005. |

## Exit criteria

- **Phase 1:** verify behavior parity, review the interface and sprites in large and small windows, navigate by keyboard, and check that music and effects are distinct and balanced during play.
- **Phase 2:** reproduce problematic collisions and confirm the final score is frozen and presented once per run.
- **Phase 3:** complete consecutive runs, including focus loss, pause, mute, and retry.
- **Phase 4:** publish comparable before-and-after measurements and repeat the gameplay checks.

Open design decisions belong in each spec. Route fixes that change observed game rules through 003 or a dedicated spec.
