# 005 · Quality-of-life improvements

**Status:** Proposed

## Problem and goal

The game has no pause or audio controls, and game over schedules a page reload. Make consecutive runs easier and give players control over the session.

## Scope and requirements

- **REQ-01:** offer pause and resume. Score, entities, and spawning do not advance while paused.
- **REQ-02:** offer **Retry** on the results screen in place of the scheduled reload. Each attempt starts with three lives, zero score, zero coins, and no carried-over entities, key states, or events.
- **REQ-03:** offer a keyboard-accessible mute control for music and effects. Retain the setting between runs within the session. Music and sound effect design belongs to [002](../002-visual-and-audio-restyle/spec.md).
- **Out of scope:** high-score tracking, persistence across visits, and new game modes.

## Acceptance criteria

- **AC-01 → REQ-01:** after pausing and waiting, the game state is unchanged. Resuming continues from that point without jumps or stuck inputs.
- **AC-02 → REQ-02:** after losing, the results remain until the player acts. Three consecutive retries do not reload the page and each has only one active game loop. Activating **Retry** twice does not start two loops.
- **AC-03 → REQ-03:** muting and retrying leaves music and effects silent, and the control shows the muted state. Unmuting plays future events without replaying missed cues.

## Tasks and verification

Integrate interface actions with the lifecycle fixed by [003](../003-gameplay-bug-fixes/spec.md). Use keyboard and mouse to check start, pause, game over, and retry. Verify audio in each state.

**Open decisions:** pause shortcut and whether switching tabs pauses the run or only clears input.

**Result:** Pending implementation and verification.
