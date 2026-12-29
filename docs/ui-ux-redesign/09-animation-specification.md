# 09. Animation specification

Play them in the gallery under **Motion demos**.

**Principle:** motion confirms what you just did. Nothing moves merely because it scrolled into view.

| Moment | Duration | What changes | Build with |
|---|---|---|---|
| Button, link and field hover | 180ms | Colour | CSS |
| Button press | 180ms | Scale 0.98 | CSS |
| Like | 240ms | Heart to 1.28 and back; only when liking | CSS keyframes |
| Account menu | 220ms | Opacity, scale from 0.96 at its button | MUI `Menu` (Fade) and CSS keyframes |
| Comments open and close | 220ms | Height | MUI `Collapse` |
| Friends sheet | 260ms | Slides up | MUI `Drawer` |
| Message | 220ms | 20px rise and fade | MUI `Snackbar` (Fade) and CSS keyframes |
| Page change | 280ms | 6px rise and fade | CSS on page wrapper |
| **New post glow** | 650ms | Apricot ring and halo fade in, then out | CSS keyframes on `::after` |
| Loading placeholder | 1.4s each way, looped | Opacity, ease-in-out | MUI `Skeleton` |
| Button working | 0.8s loop | Spinner, linear | MUI `CircularProgress` |

Everything uses one curve, `cubic-bezier(.2, 0, 0, 1)`, except the two loops.

The glow is the one showpiece. It plays on a post you have just sent, and never while reading the feed. The ring is drawn once and only its opacity changes, so it is cheap.

Switching between dark and light is instant. Fading every colour at once looks muddy and costs a full repaint per frame.

## Considered and left out

| Idea from the brief | Why not |
|---|---|
| Section reveal, staggered entrance, scroll-triggered content | A feed is scrolled daily; reveals delay reading and make scrolling feel heavy |
| Sticky section interactions | No long-form page exists. The side column is simply sticky |
| Card hover lift | Posts are not clickable, so lifting them would mislead |
| Image transitions | Photos load into a reserved space, so there is no jump; nothing more is needed |

## Technology

| Option | Verdict |
|---|---|
| CSS and MUI's transitions | **Use.** Already installed, covers every row above |
| Motion (Framer Motion) | Good, but adds a dependency for effects CSS handles |
| GSAP | For timelines and scroll scenes, which this app lacks |
| Lottie, Rive | Need authored files and a player for one 650ms effect |

## Rules

- Animate only `transform` and `opacity`. Exceptions: colour on hover, and comment height, which is user-triggered and small.
- Under `prefers-reduced-motion`, everything jumps to its end state. The prototype does this today. In the build, simple fades may stay.
- Never block input while something animates.
