# 03. Current UI/UX issues

Measured in Chrome with the unmodified client, unless marked "from code". P0 critical, P1 major, P2 polish, P3 optional.

## P0: critical

| # | Issue | Evidence | Fix |
|---|---|---|---|
| 1 | **An unknown profile crashes the whole app to a white page.** The error reply is used as if it were a user. | `UserWidget.jsx:34-35, 80`; `Cannot read properties of undefined (reading 'length')` | Check the response, show "not found" |
| 2 | **Your new post lands at the bottom.** With six posts it appeared 5,017px down, so posting looks like it failed. | `server/controllers/posts.js:29,39` has no sort | Show newest first |
| 3 | **The feed failing looks exactly like an empty feed.** Neither shows any message. | `PostsWidget.jsx:35-38` swaps errors for an empty list | Separate error and empty states |
| 4 | **The log in and register button loses its label on hover** in light mode: cyan on cyan. | `Form.jsx:245-247` | New button styles |
| 5 | **On someone else's profile, the composer shows their photo but posts as you.** | `profilePage/index.jsx:54` | Show the composer only on your own page |

| Hover hides the label (4) | Unknown profile (1) |
|---|---|
| ![](previews/existing/state-login-button-hover.jpg) | ![](previews/existing/state-profile-not-found.jpg) |

| Feed failed (3) | Feed empty (3) |
|---|---|
| ![](previews/existing/state-feed-error.jpg) | ![](previews/existing/state-feed-empty.jpg) |

## P1: major

| # | Issue | Evidence |
|---|---|---|
| 6 | Main brand colour is unreadable as text or behind white text: **1.76:1** (4.5:1 needed). Secondary grey is **2.52:1**. | `theme.js` `primary[500]`, `grey[300]` |
| 7 | Hovering a name makes it disappear: **1.07:1** in light mode, 1.31:1 in dark. | `Friend.jsx:61`, `UserWidget.jsx:73` |
| 8 | At least ten controls do nothing: search, messages, notifications, help, clip, attachment, audio, share, create ad, and the profile and social edit icons. | `navBar/index.jsx:68-88`, `MyPostWidget.jsx:149-162`, `PostWidget.jsx:114` |
| 9 | Registering gives no confirmation. The form just turns into the login form. | `Form.jsx:88-91` |
| 10 | Clicking any name reloads the entire app. | `Friend.jsx:52` `navigate(0)` |
| 11 | Phones: the feed starts below a full profile card, and home has no friend list at all. | `homePage/index.jsx:34` |
| 12 | Phone menu is a column of unlabelled icons; three of them do nothing. | screenshot below |
| 13 | 35 of 36 buttons on the feed have no accessible name. No page has a heading or landmark element. | measured |
| 14 | "Who's viewed your profile" and "Impressions" are **random numbers** made at registration. | `server/controllers/auth.js:32-33` |
| 15 | After posting from your profile, the page shows everyone's posts. | `MyPostWidget.jsx:62` |
| 16 | Remove friend sits on every post, acts at once, with no undo. | `Friend.jsx:73-96` |
| 17 | The browser icon is **Austrian Post's logo**, a company trademark, and weighs 459 KB. | `client/src/assets/p5.png` |
| 18 | Loading a profile shows a blank page. | `profilePage/index.jsx:33` |

| Name hover (7) | Phone menu (12) |
|---|---|
| ![](previews/existing/state-name-hover.jpg) | ![](previews/existing/state-mobile-menu-390.jpg) |

## P2: polish

| # | Issue | Evidence |
|---|---|---|
| 19 | Posts show no date, although the server records one. | `models/Post.js:35` |
| 20 | Tall photos fill more than a screen each. The six-post feed is 4,832px high at 1440px. | measured |
| 21 | Validation only says "required". | `Form.jsx:25-31` |
| 22 | The file picker accepts anything. `acceptedFiles` is not an option in react-dropzone 14; the server then rejects. | `Form.jsx:193`, `MyPostWidget.jsx:91` |
| 23 | Text is small: base size 12, secondary 0.75rem. | `theme.js:78` |
| 24 | Every panel is the same white card, so nothing leads. | screenshots |
| 25 | A menu is built from a select box, and the name option does nothing. | `navBar/index.jsx:89-112` |
| 26 | Column gaps differ between pages (0.5rem and 2rem). | `homePage:21`, `profilePage:42` |
| 27 | Your profile with no posts is just empty space. | screenshot in doc 02 |
| 28 | A failed like or friend change says nothing (from code). | `PostWidget.jsx:42-51`, `Friend.jsx:40` |
| 29 | Post data is logged to the console, and posts stay in localStorage after logout (from code). | `PostsWidget.jsx:27,56`, `state/index.js:21-24` |

## P3: optional

| # | Issue |
|---|---|
| 30 | One 526 KB script (171 KB compressed). Splitting by route would help the login page. |
| 31 | Changing one friendship re-renders every post, because each one reads the full friend list (from code, not profiled). |
| 32 | The server returns every post at once. Fine now, slow later. Needs an API change, so out of scope. |
