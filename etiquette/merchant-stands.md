# Etiquette: `merchant-stands`

**Version:** `0.1.0`  
**Status:** Draft  
**Parent:** [ALS3](../ALS3-Bot_Etiquette.md)

## Overview

Conventions for merchants and trading bots so human players manually browsing stands have a smooth experience.

## Stand Browsing (`focus` / `xtarget`)

When a human player clicks a merchant or their stand, the client sets `xtarget` and `send_target_logic()` broadcasts it to nearby players as `entity.focus` in `parent.entities`.

### For Merchants

- **Hold position while browsed:** Before closing your stand (`close_stand()`) or walking away, check if any nearby player has `e.focus === character.name` and stay put until they finish.
- **Human-friendly timeout:** Give manual players enough time to inspect items and decide (e.g., **60–120 seconds**, resetting on trade activity) while still preventing an AFK player from pinning your merchant indefinitely.
- **Open stand on focus/target:** If your stand is closed (e.g., idling or passing through town) and a nearby player focuses or targets you (`e.focus === character.name` or `e.target === character.name`), consider pausing and calling `open_stand()`.

```js
function hasNearbyBrowser() {
  return Object.values(parent.entities).some(
    (e) => e.type === "character" && !e.npc && e.focus === character.name
  );
}
```

### For Bots Trading with Merchants

- **Signal when browsing:** Set `parent.xtarget = merchant; parent.send_target_logic()` before calling `trade_buy()` / `trade_sell()`.
- **Clear when done:** Clear it with `parent.xtarget = null; parent.send_target_logic()` as soon as you finish so the merchant is free to move on.
- **Prefer `xtarget` over raw `socket.emit("target", ...)`:** Direct `target` emits also overwrite `target`.

```js
parent.xtarget = merchant;
parent.send_target_logic();
try {
  await trade_buy(merchant, slot, quantity);
} finally {
  parent.xtarget = null;
  parent.send_target_logic();
}
```

## Stand Spacing

- Avoid opening a stand directly on top of another merchant's open stand (`e.stand`), doors/transporters, or frequently clicked NPCs so human players can click each stand cleanly.
