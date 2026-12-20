# Product specification: current baseline

**Status:** Initial source review; product validation pending.

## Overview

Little Red Flying Hood is a side-scrolling browser arcade game. The player flies, avoids ghosts and boxes, and collects coins to keep their lives and increase their score.

## Current behavior

1. Opening `index.html` shows the title, a **Play!** button, and instructions for **Space** and **Down Arrow**.
2. Selecting **Play!** hides the start screen, shows the canvas, and starts the game.
3. The game displays the character, background, lives, score, and coin count.
4. **Space** triggers flight and **Down Arrow** triggers a faster descent on every `keydown`, including repeated events. Releasing a key has no gameplay effect.
5. Ghosts, boxes, coins, and apples (`PowerDown` entities) move toward the player.
6. The player starts with three lives. Ghosts and boxes cost lives, while collected coins increase the coin count. With fewer than three lives and at least three coins, the game clears the coin count and restores one life.
7. An apple collision sets lives to zero. At zero lives, the code can trigger the game-over flow, display the score, and schedule a page reload.
8. The game plays background music and sound effects for selected events.

Timing, scoring, collision, and game-over details describe the current implementation. Confirm them in the browser and agree on expected behavior before treating them as product requirements.

## Platform

- Static browser game with an HTML interface, CSS styles, and Canvas 2D rendering.
- Plain JavaScript loaded as classic scripts from `index.html`.
- No production package dependencies or build system. Vitest and Playwright are used for development tests only.
- Graphics and audio are local. The stylesheet imports the Griffy font from Google Fonts.

## Undefined product requirements

There are no confirmed requirements for levels, high scores, touch controls, pause, restart without reloading, audio settings, gamepads, window resizing, or accessibility. Proposed changes are tracked in the [roadmap](roadmap.md).
