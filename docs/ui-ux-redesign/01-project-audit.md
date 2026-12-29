# 01. Project audit

**Repository:** `D:\POST_REST-MERN`, branch `main` at `da13023`, working tree clean and level with `origin/main` when inspected on 26 December 2026. An older clone at `D:\tmp\post-rest` (`c99a89e`, with uncommitted edits) was left untouched.

## What it is

Postrest is a small social network. People register with a name, picture, location and occupation, post text with an optional image, like posts, and add or remove friends. Its one line of brand voice is on the login page: "Welcome to Postrest, the Social Media for Sociopaths!" (`client/src/scenes/loginPage/index.jsx:28`).

**Users:** the code defines one kind, a registered member. There are no admin, moderator or guest roles.

## Workflows that exist

```mermaid
flowchart LR
  L["/ Log in"] <--> R["/ Create account (same route)"]
  L -->|success| H["/home Feed"]
  H -->|click a name| O["/profile/:id Someone else"]
  H -->|click own card| M["/profile/:id You"]
  O --> H
  M --> H
  H -->|log out or expired session| L
```

| Workflow | Works | Notes |
|---|---|---|
| Register, log in, log out | Yes | Tokens last 7 days; a 401 logs you out |
| Read the feed | Yes | All posts, oldest first, no paging |
| Post text and image | Yes | Images go to Cloudinary |
| Like, unlike | Yes | |
| Add, remove friend | Yes | Mutual, immediate, no confirmation |
| Download a post image | Yes | |
| Read comments | Yes | **Nobody can write one: there is no route** |
| Search, messages, notifications, help, share, clip, attachment, audio, create ad, edit social links | **No** | Drawn on screen with no code behind them |

The README also claims real-time updates over WebSockets. There is no such code.

## Stack

| Area | Found |
|---|---|
| Frontend | React 18.3, Vite 5.4, react-router-dom 6.27 with `BrowserRouter` |
| Components and styling | MUI 6.1 with Emotion, inline `sx` and props; one theme file, `client/src/theme.js` |
| State | One Redux Toolkit slice (`mode`, `user`, `token`, `posts`), saved to localStorage by redux-persist |
| Forms | Formik and Yup |
| Icons and font | `@mui/icons-material`; Rubik from Google Fonts |
| Animation | None beyond MUI defaults |
| Backend | Express 4, Mongoose 8, JWT, bcrypt, Multer, Cloudinary |
| Responsive | JavaScript `useMediaQuery` at 1000px (and 600px in the form). No CSS breakpoints |
| Tests, CI | None |

**API used by the client:** `POST /auth/register`, `POST /auth/login`, `GET /posts`, `POST /posts`, `GET /posts/:userId/posts`, `PATCH /posts/:id/like`, `GET /users/:id`, `GET /users/:id/friends`, `PATCH /users/:id/:friendId`.

## How the app was run

The running development API points at a **remote** database, so no test account or post was created there. Instead the unmodified client was built to a temporary folder and pointed at an in-memory stand-in with the same routes, response shapes and seed content. Screenshots therefore show the real interface with stand-in data. The stand-in is not in this repository.

**Not covered:** real network speed, real Cloudinary uploads, browsers other than Chrome, and screen reader testing.
