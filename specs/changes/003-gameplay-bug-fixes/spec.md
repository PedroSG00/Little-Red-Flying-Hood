# 003 · Game-over and collision bug fixes

**Status:** Proposed · **Related:** OBS-01, OBS-02, OBS-07

## Problem and goal

Game over can run repeatedly and attempts to cancel a timer by a fixed ID. Collisions mutate collections while iterating and can remove a different entity from the one involved. Multiple hits in one tick can skip the zero-lives check.

## Scope and requirements

- **REQ-01:** when lives run out, end the run once, freeze the score, stop active simulation, and play the final cue once. Keep the existing automatic return for this delivery and schedule it only once.
- **REQ-02:** remove the exact coin or apple involved and count each pickup once, including when several entities are present.
- **REQ-03:** keep lives between zero and three and prevent a finished run from becoming active again. Proposed damage rule: lose one life for each continuous contact with a hazard.
- **Out of scope:** hitbox redesign, difficulty balancing, and retry without reload from [005](../005-quality-of-life/spec.md).

## Acceptance criteria

- **AC-01 → REQ-01/03:** with one life left and two hits in one tick, the run ends at zero with a fixed score. The gameplay music stops and the final cue is triggered once. No new entities spawn and the score does not change before the return.
- **AC-02 → REQ-02:** given two coins or two apples where only the second touches the player, remove the second and retain the first. Two coins collected in one tick without obstacles each count once.
- **AC-03 → REQ-03:** sustained contact with a ghost or box does not drain lives repeatedly. After separation, another contact is treated as new.

## Tasks and verification

Reproduce the scenarios with controlled entity placement and record lives, remaining entities, and transitions. Fix timer and contact tracking, repeat the scenarios, and check game over in the browser.

**Open decisions:** decide precedence when lethal damage, an apple, and coin redemption coincide, and when a coin overlaps the player and a ghost in the same tick. Add acceptance criteria for those outcomes before implementing.

**Result:** Pending implementation and verification.
