# Specification roadmap

All six specs are **Proposed**. The order reflects delivery dependencies. The [product baseline](product.md) and [technical backlog](backlog.md) come from source review; reproduce relevant scenarios in the browser before implementing each spec.

| Phase | Spec | Deliverable | Dependencies |
| --- | --- | --- | --- |
| 1 · Foundations and presentation | [001 · Core refactor](changes/001-refactor.md) | Separate simulation, rendering, and input, with behavior parity checks. | None. |
| 1 · Foundations and presentation | [002 · Visual and audio restyle](changes/002-re-style.md) | Refresh the menu, HUD, and game-over screen; improve gameplay sprites, animations, background music, and sound effects. | Art and sound exploration can run alongside 001; integration follows the refactor. |
| 2 · Stability | [003 · Gameplay bug fixes](changes/003-bugs-de-partida.md) | End each run once and fix collision tracking. | 001. If the game-over bug blocks validation of 002, finish 003 before closing 002. |
| 3 · Playability | [004 · Controls](changes/004-controles.md) | Make keyboard flight and descent predictable. | 001 and 003. |
| 3 · Playability | [005 · Quality of life](changes/005-calidad-de-vida.md) | Add pause, retry without reloading, and mute controls. | 002, 003, and 004. |
| 4 · Performance | [006 · Performance](changes/006-rendimiento.md) | Measure and reduce work per frame while preserving agreed rules. | Capture initial measurements during 001; optimize and compare against a fresh baseline after 005. |

## Exit criteria

- **Phase 1:** verify behavior parity, review the interface and sprites in large and small windows, navigate by keyboard, and check that music and effects are distinct and balanced during play.
- **Phase 2:** reproduce problematic collisions and confirm the final score is frozen and presented once per run.
- **Phase 3:** complete consecutive runs, including focus loss, pause, mute, and retry.
- **Phase 4:** publish comparable before-and-after measurements and repeat the gameplay checks.

Open design decisions belong in each spec. Route fixes that change observed game rules through 003 or a dedicated spec.
