# 004 · Flight and descent controls

**Status:** Proposed · **Related:** OBS-03

## Problem and goal

Actions run on `keydown` and the `pressed` state is never updated. Make flight and descent predictable when pressing, holding, or releasing a key.

## Scope and requirements

- **REQ-01:** keep Space for flight and Down Arrow for descent. Proposed model: a held key applies an action through simulation updates independently of keyboard auto-repeat.
- **REQ-02:** define how simultaneous keys are handled and clear input on focus loss or when leaving the run. Capture gameplay keys only during active play.
- **Out of scope:** touch controls, gamepad support, and remapping.

## Acceptance criteria

- **AC-01 → REQ-01:** given the same initial state and number of ticks between press and release, the vertical trajectory is identical with or without extra repeat events. Releasing the key stops applying the action while gravity may continue.
- **AC-02 → REQ-02:** pressing both keys in either order follows the agreed rule. Losing and restoring focus while holding a key does not leave an action stuck. The menu's start button still works with the keyboard.

## Tasks and verification

Compare current controls with the proposed model in play. Document the chosen behavior and adjust input handling. Check short presses, holds, rapid presses, simultaneous keys, focus loss, and movement at the top and bottom boundaries.

**Open decisions:** sustained input versus a discrete impulse, precedence for simultaneous inputs, and acceleration and speed values.

**Result:** Pending implementation and verification.
