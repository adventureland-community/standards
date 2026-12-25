# Etiquette: `chat`

**Version:** `0.1.0`  
**Status:** Draft  
**Parent:** [ALS3](../ALS3-Bot_Etiquette.md)

## Overview

Conventions for keeping local chat readable for human players.

## `say()` vs. `pm()` and `game_log()`

- Avoid using `say()` for routine status updates, debug output, stand greetings, or repetitive trade announcements—it clutters local chat for nearby humans.
- When you need to communicate with a specific player (e.g., responding to a human browsing your stand), prefer `pm(name, message)` so it goes directly to them instead of everyone nearby.
- Prefer `game_log()` (or your own UI/console) for bot diagnostics and status messages.
- Reserve `say()` for rare messages genuinely meant for everyone nearby.
