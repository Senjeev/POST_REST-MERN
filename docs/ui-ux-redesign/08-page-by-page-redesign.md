# 08. Page-by-page redesign

Issue numbers refer to [doc 03](03-current-ui-ux-issues.md). The gallery has every page at four widths and every state, in both modes. File-level work is in [doc 11](11-technical-implementation-plan.md).

## Log in (`/`)

| Today | Dusk, dark | Dusk, light |
|---|---|---|
| ![](previews/existing/login-1440.jpg) | ![](previews/redesigned/login-1440.jpg) | ![](previews/redesigned/login-1440-light.jpg) |
| ![](previews/existing/login-390.jpg) | ![](previews/redesigned/login-390.jpg) | ![](previews/redesigned/login-390-light.jpg) |

- **Problems:** 4, 6, 21; no visible identity.
- **References:** Tumblr log in, Pixelfed.
- **Design:** one panel over a crowd photo, with the tagline as the headline. The photo is dimmed and the panel is nearly solid, so the form stays easy to read.
- **Behaviour:** empty fields get a specific message, and focus goes to the first one. Wrong details and lost connections show above the form and stay. An expired session is explained. Already logged in goes to the feed.
- **Build:** restyle `loginPage/index.jsx` and `Form.jsx`. Formik, Yup and the request stay.

| Empty fields | Wrong details | No connection |
|---|---|---|
| ![](previews/redesigned/states/login-invalid.jpg) | ![](previews/redesigned/states/login-wrong-light.jpg) | ![](previews/redesigned/states/login-offline.jpg) |

| Logging in | Session ended | After registering |
|---|---|---|
| ![](previews/redesigned/states/login-busy.jpg) | ![](previews/redesigned/states/login-expired-light.jpg) | ![](previews/redesigned/states/login-created.jpg) |

## Create account (`/`)

| Today | Dusk, dark | Dusk, light |
|---|---|---|
| ![](previews/existing/register-1440.jpg) | ![](previews/redesigned/register-1440.jpg) | ![](previews/redesigned/register-1440-light.jpg) |
| ![](previews/existing/register-390.jpg) | ![](previews/redesigned/register-390.jpg) | ![](previews/redesigned/register-390-light.jpg) |

- **Problems:** 9, 21, 22.
- **Design:** the same seven details, two to a row. The picture comes first because it is what others will see.
- **Behaviour:** the picture previews at once, and the wrong kind of file is refused on the spot. "Email already used" sits on the email field. Success returns to log in with a confirmation and the email filled in.
- **Build:** same component. Optionally give it its own address, `/register`, so it can be linked and the back button works.

| Empty fields | Filled in | Email already used |
|---|---|---|
| ![](previews/redesigned/states/register-invalid.jpg) | ![](previews/redesigned/states/register-filled-light.jpg) | ![](previews/redesigned/states/register-taken.jpg) |

## Feed (`/home`)

| Today | Dusk, dark | Dusk, light |
|---|---|---|
| ![](previews/existing/home-1440.jpg) | ![](previews/redesigned/home-1440.jpg) | ![](previews/redesigned/home-1440-light.jpg) |
| ![](previews/existing/home-390.jpg) | ![](previews/redesigned/home-390.jpg) | ![](previews/redesigned/home-390-light.jpg) |

- **Problems:** 2, 3, 7, 8, 10 to 14, 16, 19, 20, 24, 25, 28.
- **References:** Mastodon, Tumblr, Bluesky.
- **Design:** the feed takes the wide column on the left; you, your friends and the sponsor sit in one narrow column on the right. Photos open each post.
- **Behaviour:** a new post appears on top and glows once. Likes change at once and roll back if refused. Friend changes offer Undo. "Add friend" shows only for people who are not friends yet.
- **Photos:** wide ones are lightly cropped to fit; tall ones are shown whole. Download still gives the original.
- **Removed pending your decision:** the controls in issue 8 and the random numbers in issue 14.
- **Kept:** the sponsor panel, comments (read-only), download, dark mode.

| Loading | Empty | Failed |
|---|---|---|
| ![](previews/redesigned/states/home-loading.jpg) | ![](previews/redesigned/states/home-empty-light.jpg) | ![](previews/redesigned/states/home-error.jpg) |

| Image attached | Just posted | Post failed, text kept |
|---|---|---|
| ![](previews/redesigned/states/home-image.jpg) | ![](previews/redesigned/states/home-posted.jpg) | ![](previews/redesigned/states/home-posterror-light.jpg) |

| Tall photo | Photo missing | People without pictures |
|---|---|---|
| ![](previews/redesigned/states/home-tall.jpg) | ![](previews/redesigned/states/home-brokenphoto-light.jpg) | ![](previews/redesigned/states/home-nopic.jpg) |

Also in the gallery: adding an image, image refused, posting, comments open, account menu, friend added, friend change failed, like failed, download failed, no friends, friends failed, and the phone friends sheet.

## Your profile (`/profile/:userId`)

| Today | Dusk, dark | Dusk, light |
|---|---|---|
| ![](previews/existing/profile-own-1440.jpg) | ![](previews/redesigned/profile-own-1440.jpg) | ![](previews/redesigned/profile-own-1440-light.jpg) |
| ![](previews/existing/profile-own-390.jpg) | ![](previews/redesigned/profile-own-390.jpg) | ![](previews/redesigned/profile-own-390-light.jpg) |

- **Problems:** 14, 15, 27.
- **Design:** your name is the page heading, with your portrait and three facts.
- **Behaviour:** after posting, the list stays yours. With no posts, it invites you to write one.

## Someone's profile (`/profile/:userId`)

| Today | Dusk, dark | Dusk, light |
|---|---|---|
| ![](previews/existing/profile-other-1440.jpg) | ![](previews/redesigned/profile-other-1440.jpg) | ![](previews/redesigned/profile-other-1440-light.jpg) |
| ![](previews/existing/profile-other-390.jpg) | ![](previews/redesigned/profile-other-390.jpg) | ![](previews/redesigned/profile-other-390-light.jpg) |

- **Problems:** 1, 5, 10, 16, 18.
- **References:** Bluesky and Mastodon profiles.
- **Design:** the header is a blurred copy of the person's newest photo. It needs no new data, and the blur makes clear it is mood rather than a cover they chose.
- **Behaviour:** one action beside the name: Add friend (filled) or Remove friend (outlined). No composer. Moving between people no longer reloads the app.

| Not yet a friend | No posts | Loading |
|---|---|---|
| ![](previews/redesigned/states/profile-stranger.jpg) | ![](previews/redesigned/states/profile-noposts-light.jpg) | ![](previews/redesigned/states/profile-loading.jpg) |

| Failed to load | Unknown person |
|---|---|
| ![](previews/redesigned/states/profile-error-light.jpg) | ![](previews/redesigned/states/profile-missing.jpg) |

## Unknown address (new, replaces a blank screen)

| Today | Dusk, dark | Dusk, light |
|---|---|---|
| ![](previews/existing/state-unknown-route-1440.jpg) | ![](previews/redesigned/not-found-1440.jpg) | ![](previews/redesigned/not-found-1440-light.jpg) |

Shown for any address the app does not know. If you are logged out, the button leads to log in.
