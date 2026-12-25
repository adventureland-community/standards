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
- **Use `e.afk` to tailor wait times:** The server broadcasts `e.afk` on nearby player entities (`false` = active human in a full client with recent input, `true` = AFK client, `"code"` = headless/`no_html` bot, `"bot"` = server bot; headless `"code"`/`"bot"` clients cannot clear `afk` to `false`).
  - **Active human (`e.afk === false`):** Use a generous timeout (e.g., **60–120 seconds**, resetting on trade activity) so a manual player has plenty of time to inspect items and decide.
  - **Bot or AFK (`e.afk === "code"`, `"bot"`, or `true`):** Use a shorter timeout (e.g., **5–15 seconds**) since bots trade programmatically and AFK clients may have left focus on you indefinitely.
- **Open stand on focus/target:** If your stand is closed (e.g., idling or passing through town) and a nearby player focuses or targets you (`e.focus === character.name` or `e.target === character.name`), consider pausing and calling `open_stand()`.

```js
function getNearbyBrowsers() {
  return Object.values(parent.entities).filter(
    (e) => e.type === "character" && !e.npc && e.focus === character.name
  );
}

// Active human vs. bot / AFK browser:
// const hasHumanBrowser = getNearbyBrowsers().some((e) => e.afk === false);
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

## Stand Spacing & Chat

- Avoid opening a stand directly on top of another merchant's open stand (`e.stand`), doors/transporters, or frequently clicked NPCs so human players can click each stand cleanly.
- Avoid using `say()` to greet browsers or advertise your stand—if you need to message a specific player, prefer `pm(name, message)` (see [etiquette/chat.md](chat.md)).
