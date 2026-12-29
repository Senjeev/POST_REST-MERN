# 06. Design direction

**Chosen: Dusk.** Decided 26 December 2026, from four options.

![](previews/redesigned/home-1440.jpg)

## How we got here

1. The first proposal was a postal theme. It was turned down. It is kept in `previews/archive-postal/`.
2. Four new directions followed: Daylight, Gallery, Dusk and Blocks. Compare them in `previews/options/index.html`.
3. Dusk was picked, with a light mode added.

## The idea

People open Postrest at the end of the day to look at what others did with theirs. Dusk is that hour: the room is dim and the photos are the light source.

- **Photos lead.** They run edge to edge at the top of a post, and nothing on screen is brighter than they are.
- **One warm colour.** Apricot marks what you can act on. Everything else is violet.
- **Portraits rest on the photo's lower edge,** tying each person to their picture.
- **One flourish:** a post you have just sent glows once, like a lamp coming on. Nothing else shows off.

## Dark and light

Light mode is the same hour seen from outside: a pale lavender page, white panels, violet-black text. The apricot button stays the same in both, so the app keeps its face.

Apricot is too pale to read as text on white (1.90:1), so in light mode links use a burnt orange instead (6.87:1). See [doc 07](07-design-system.md).

| Dark | Light |
|---|---|
| ![](previews/redesigned/profile-other-1440.jpg) | ![](previews/redesigned/profile-other-1440-light.jpg) |

## Voice

Dry, short, polite. Humour is allowed in empty states. It is not allowed in errors, buttons or labels.

## Left out on purpose

- **Glass effects, gradients and neon.** They are the usual dark-app decoration and compete with photos.
- **Pure black.** Panels need a visible step up from the page.
- **Shadows on posts.** Only things that float have them.

## Risks

| Risk | Answer |
|---|---|
| Dark interfaces can look alike | The violet and apricot pair, the resting portraits and wide photos carry the identity |
| A feed with few photos looks plainer | Text-only posts are set larger, so they hold their own |
| The login photo is a sample from the repository, and its source is not recorded | Confirm you may use it, or replace it before launch |
