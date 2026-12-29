# 02. Existing page inventory

The router (`client/src/App.jsx`) has three routes. They produce five distinct screens, plus one gap.

| Screen | Route | Source | Purpose |
|---|---|---|---|
| Log in | `/` | `scenes/loginPage/index.jsx`, `Form.jsx` | Enter the app |
| Create account | `/` (local state, no address of its own) | same | Join |
| Feed | `/home` | `scenes/homePage/index.jsx` | Read and write posts |
| Your profile | `/profile/:userId` | `scenes/profilePage/index.jsx` | Your details, friends, posts |
| Someone's profile | `/profile/:userId` | same | Their details, friends, posts |
| Unknown address | none | none | **Blank grey screen** |

There are no settings, reports, notifications, search results or post detail pages, so none were designed.

## Log in
![](previews/existing/login-1440.jpg)
- **Components:** `LoginPage`, `Form`, MUI `TextField`, `Button`, `Snackbar`.
- **Functions:** email and password check, loading spinner, server error alert, switch to register.
- **Main problems:** button label vanishes on hover, link text at 1.76:1 contrast, "required" is the only validation help, logged-in visitors are shown this page again.
- **Proposed:** one panel over a photo, errors beside the form, redirect when already logged in.

## Create account
![](previews/existing/register-1440.jpg)
- **Components:** as above, plus `react-dropzone`.
- **Functions:** seven required fields including a picture.
- **Main problems:** no success message, no picture preview, any file type can be chosen, no address of its own.
- **Proposed:** one compact form, two fields to a row, with an instant picture preview.

## Feed
![](previews/existing/home-1440.jpg)
- **Components:** `Navbar`, `UserWidget`, `MyPostWidget`, `PostsWidget`, `PostWidget`, `Friend`, `AdvertWidget`, `FriendListWidget`.
- **Functions:** write a post, like, show comments, download, add or remove friends, dark mode, log out.
- **Main problems:** newest posts at the bottom, failure looks like emptiness, many dead controls.
- **Proposed:** newest first, working controls only, clear states, bottom bar on phones.

## Your profile
![](previews/existing/profile-own-1440.jpg)
- **Components:** same widgets, without the advert.
- **Main problems:** no page title or identity, empty space when you have no posts, and after posting the list fills with everyone's posts.
- **Proposed:** name-led header, a useful empty state, and a list that stays yours after posting.

## Someone's profile
![](previews/existing/profile-other-1440.jpg)
- **Main problems:** the composer shows their photo but posts as you; the friend button is not in the profile card; an unknown person crashes the page.
- **Proposed:** a header from their newest photo, one clear friend action, no composer, a proper "not found" message.

## Unknown address
![](previews/existing/state-unknown-route-1440.jpg)
- **Proposed:** a short "Nobody here" page with a way back.
