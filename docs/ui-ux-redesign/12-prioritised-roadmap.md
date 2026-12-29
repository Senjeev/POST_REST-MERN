# 12. Prioritised roadmap

Each phase can ship by itself. Sizes compare phases with each other; they are not time estimates.

| Phase | Contents | Issues | Size |
|---|---|---|---|
| **1. Stop the breakage** | Crash on unknown profile, newest first, feed error and empty states, button and name hover, composer on others' profiles, posting from your profile, no full reloads | 1 to 5, 7, 10, 15 | S |
| **2. Foundation** | Both palettes, Sora, icon, mode switch, shared components, accessible names, landmarks | 6, 13, 17, 23, 26 | M |
| **3. Front door** | Log in, create account, login photo, redirect, not-found page | 9, 21, 22 | M |
| **4. Feed** | Top bar, phone tabs, composer, post, tall photos, glow, messages, undo | 8, 11, 12, 14, 16, 19, 20, 24, 25, 28 | L |
| **5. Profiles** | Blurred header, loading, empty, failed and not-found states | 18, 27 | M |
| **6. Finish** | Motion, lazy loading, console clean-up, full check at all widths in both modes | 29 to 31 | S |

**All six phases are built** (26 to 29 December 2026).

Phase 2 used the recommended answers to decisions 1 (new visitors see dark) and 5 (new icon). To change the first, edit `mode` in `client/src/state/index.js` and the default colour in `client/index.html`.

Phase 3 shipped without the sample concert photo, whose source is unconfirmed (decision 6). An original drawing, `client/src/assets/dusk.svg`, takes its place. To use a photo instead, change the one image in `client/src/components/DoorLayout.jsx`.

Phase 4 used the recommended answers to decisions 2, 3 and 4. `client/src/assets/` has three pictures nothing uses any more: `p5.png`, `twitter.png` and `linkedin.png`.

Phase 5 differs from the design in two ways. The side column on someone's profile keeps its add and remove buttons, because they already worked. While posts load, the header holds the photo's place so the page doesn't jump.

Phase 6 went slightly past its list. Posts are no longer saved in the browser at all, since every page loads them afresh. Because pages now load on demand, there is also a screen for a page whose code can't be fetched, with a Reload button. Issue 31 was already fixed in phase 4; a count confirmed that changing one friendship redraws no posts.

## Decided

**Feed controls** (29 December 2026): controls that do nothing are hidden, the random numbers are off the screen, and the sponsor panel stays without "Create Ad".

The direction is **Dusk**, with dark and light modes (26 December 2026).

## Decisions needed

| # | Question | Recommended | If you prefer otherwise |
|---|---|---|---|
| 1 | Which mode do new visitors see first? | Dark: it is the design's identity. People who already chose keep their choice | Follow the device's setting, or light as today |
| 2 | What happens to controls that do nothing? | Hide them until they work | Keep them, marked "Coming soon" |
| 3 | Keep the random "viewed" and "impressions" numbers? | Remove from the screen; the data stays | Keep them where they are |
| 4 | Keep the made-up sponsor panel? | Keep, without "Create Ad" | Remove |
| 5 | Replace the icon? | Yes: it is another company's trademark | None recommended |
| 6 | May the sample concert photo be used on the login page? | Only if you can confirm its source | Supply another; any dark, wide crowd or evening photo works |

## Out of scope, worth knowing

These need backend work, so they are not in the designs: writing comments, search, paging the feed, editing a profile, deleting a post, resetting a password.
