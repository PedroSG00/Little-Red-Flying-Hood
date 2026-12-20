# 002 · Visual and audio restyle

**Status:** Proposed · **Related:** OBS-04, OBS-05

## Problem and goal

The menu uses rigid dimensions, and the HUD and final score are drawn at fixed positions. Refresh the interface, gameplay sprites, and sound so they share a cohesive identity and make important objects and events easy to recognize.

## Scope and requirements

- **REQ-01:** give the start menu, HUD, and game-over screen a consistent visual direction and a clear hierarchy for actions, counters, and the final score.
- **REQ-02:** keep the interface readable and free of overlap in large and narrow windows, with visible keyboard focus and a readable fallback font.
- **REQ-03:** refresh the player, ghost, coin, and apple sprites and the visual treatment of the boxes. Review sprite silhouettes, contrast against the background, and existing animation frames so the player can distinguish hazards from collectible coins and recognize movement and death states. Align artwork with existing collision bounds without changing collision geometry.
- **REQ-04:** improve the background music and review or replace effects for coin pickup, damage, life recovery, and game over. Balance their relative levels so the cues remain distinguishable over the music and avoid abrupt volume jumps.
- **Out of scope:** new game rules, hitbox changes, mid-run playfield resizing, touch controls, and the new pause, retry, and mute controls in [005](../005-quality-of-life/spec.md). Repeated event playback caused by lifecycle or collision bugs belongs to [003](../003-gameplay-bug-fixes/spec.md).

## Acceptance criteria

- **AC-01 → REQ-01:** across start, active play, and game over, the main action, the three HUD counters, and the final score are easy to identify against the background.
- **AC-02 → REQ-02:** at the proposed review sizes (1280×720 and 390×844, opening the page at each size), the menu and HUD remain visible without overlap. **Tab** shows focus, **Enter** activates **Play!**, and text remains readable with the external font blocked. Review the final layout separately if the current game-over bug prevents capturing it.
- **AC-03 → REQ-03:** in a gameplay capture with the player, a ghost, a box, a coin, and an apple visible, each is identifiable against the background. Player and animated entity frames show no unintended clipping or jumps; the same controlled contacts register as before.
- **AC-04 → REQ-04:** in a controlled run that includes pickup, damage, life recovery, and game over, a reviewer can distinguish each cue against the music at the same playback volume. The music loops without an audible seam or abrupt level change, and no cue clips or overwhelms the others. If 003 blocks the full run, audition the affected cue separately and repeat the integrated check after 003.

## Tasks and verification

1. Prepare visual references for all three views, sprite previews against the gameplay background, and audio samples for review.
2. Update the interface and sprite assets, then check animation frames against their existing hitboxes.
3. Update the music and effects, verify playback and cue levels in the browser, and record attribution for any third-party assets used.
4. Compare screenshots at both review sizes, check keyboard navigation and font fallback, and capture a short playthrough for sprite and audio review.

**Open decisions:** final art direction (suggested starting point: night forest with red accents), contrast targets, which assets to redraw or replace, and the music and sound direction.

**Result:** Pending implementation and verification.
