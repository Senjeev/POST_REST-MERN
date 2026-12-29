# 11. Technical implementation plan

**Verdict: feasible in the client alone.** No API, database or login change is needed, and **no new dependency**. Line numbers refer to `da13023`.

## Changes by file (`client/src/`)

| File | Change | Risk |
|---|---|---|
| `theme.js` | Both palettes from [doc 07](07-design-system.md), type scale, `lg` breakpoint, component defaults (`MuiButton`, `MuiTextField`, `MuiMenu`). Keep the `neutral` and `background.alt` keys so nothing breaks mid-way | Medium: affects every screen |
| `index.css`, `client/index.html` | Sora instead of Rubik, loaded with `<link>` rather than CSS `@import`. New icon. Description tag | Low |
| `App.jsx` | Redirect `/` to `/home` when logged in; catch-all route; optional `/register` | Low |
| `scenes/loginPage/*` | Panel over a photo, field-level messages, success notice, `accept` for files. Validation rules and requests stay | Medium: it is the front door |
| `scenes/navBar/index.jsx` | Top bar, real `Menu`, named mode switch, phone tab bar | Medium |
| `scenes/homePage/index.jsx` | Two-column CSS grid instead of `useMediaQuery`; `main` landmark | Low |
| `scenes/profilePage/index.jsx` | Header with blurred newest photo, not-found and loading states, composer only when it is you, effect depends on `userId` | Medium |
| `widgets/UserWidget.jsx` | Slimmer summary; check `response.ok`; reload when `userId` changes | Low |
| `widgets/MyPostWidget.jsx` | Growing text area, picture preview, pending state, `accept`. On a profile keep only your posts | Medium |
| `widgets/PostsWidget.jsx` | Loading, empty and error states; newest first; remove `console.log`; reload when `userId` changes | Medium |
| `widgets/PostWidget.jsx` | Photo first, resting portrait, tall-photo handling, missing-photo fallback, date, `aria` labels, instant like with rollback | Medium |
| `widgets/FriendListWidget.jsx` | New rows, empty message, reload when `userId` changes | Low |
| `components/Friend.jsx` | Remove `navigate(0)`; split into a person row and a friend button; undo | Medium |
| `components/UserImage.jsx` | Crop towards the face; correct `alt`; initials when there is no picture | Low |
| `state/index.js` | Clear `posts` on logout; optional notice for expired sessions | Low |

**New shared components:** `PostPhoto`, `ProfileHeader`, `FriendButton`, `StateMessage`, `PostSkeleton`, `Toast`, `TabBar`, `FriendsSheet`, `NotFoundPage`.

**Assets:** an original icon, drafted at `previews/prototype/mark.svg`, and a login photo. The preview uses a resized copy of `server/public/assets/post5.jpeg` (484 KB at full size). Its source is not recorded in the repository, so confirm the rights or replace it, and ship a compressed copy with the client.

## Details that need care

1. **`navigate(0)` hides a second bug.** Effects run once (`[]`), so removing the reload without adding `userId` to them would leave the old person on screen. Change both together, and ignore replies that arrive after you have moved on.
2. **Dates.** New posts have `createdAt`. Seeded ones may not. The creation time can be read from the first eight characters of a post's `_id`, so sorting and dates always have a value.
3. **Newest first** is done in the client by sorting a copy. The API's reply does not change.
4. **`primary.main` can no longer be a text colour.** Today it colours the register link (`Form.jsx:272`) and the button label on hover (`Form.jsx:247`). In Dusk's light mode that apricot is 1.90:1 on white. Move text uses to the new `link` colour, and check `primary.light` and `primary.dark` in `Friend.jsx`, `UserWidget.jsx` and `navBar/index.jsx` too, as their meaning changes.
5. **Undo** calls the same friend request again, which toggles it back.
6. **Friends arrive in two shapes,** ids after login and full objects later. Keep the existing check in `Friend.jsx:26`.
7. **Login messages.** The server says "User does not exist" or "Invalid Credentials". Showing one shared message is a client text change, and also avoids revealing who has an account on screen.

8. **Tall or wide** is not stored with a post. Read the picture's natural size when it loads, inside a frame that already has its final height on that screen. On phones, where the two frames differ, keep the 4:3 frame if nothing is known yet, or accept one small shift.
9. **The profile header** uses the newest photo among the posts already fetched for that page. No extra request.
10. **Mode** already lives in Redux and is saved in the browser. Set `color-scheme` on the page as well, so scrollbars and form controls match, and set the page colour before React starts to avoid a white flash in dark mode.

## API and state

| | Impact |
|---|---|
| Requests, replies, tokens | None |
| Database | None |
| Redux | No new slice. Loading and error states stay local to each widget |
| Saved browser state | Same shape, so nobody is logged out |

## Performance

- Today: one 526 KB script (171 KB compressed) and a 459 KB icon. The new icon is under 1 KB.
- Load the feed and profile pages on demand with `React.lazy`.
- Reserve photo space and add `loading="lazy"`.
- Blurred copies are used only behind tall photos and in profile headers. Blur is work for the graphics chip, so test scrolling on a modest phone; a plain panel colour is the fallback.
- Cloudinary can serve smaller pictures by adding size options to the address. Test with your account settings first.
- Read friendship as a true/false value per post, so one change does not redraw them all.

## Regression risks and checks

There are no tests today, so each phase needs these checked by hand or script: register with picture; log in right and wrong; expired session; post with and without picture; rejected picture; like and unlike; add, remove and undo; move profile to profile; unknown profile; both modes, and the saved mode after reload; every page at four widths; keyboard only.

**Hosting:** the earlier audit (`D:\reports\Postrest codebase audit.md`) saw the live site return 404 when `/home` was opened directly. It was not rechecked here. If it is still true, the host needs a rule that sends all paths to `index.html`; the new not-found page cannot help before that.
