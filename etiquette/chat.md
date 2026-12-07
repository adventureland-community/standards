# Etiquette: `chat`

**Version:** `0.1.0`  
**Status:** Draft  
**Parent:** [ALS3](../ALS3-Bot_Etiquette.md)

## Overview

Conventions for keeping local chat readable for human players.

## `say()` vs. `game_log()`

- Avoid using `say()` for routine status updates, debug output, or repetitive announcements—it clutters local chat for nearby humans.
- Prefer `game_log()` (or your own UI/console) for bot diagnostics and status messages.
- Reserve `say()` for rare messages meant for nearby human players.
