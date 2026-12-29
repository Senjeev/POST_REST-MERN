# 07. Design system

These values match `previews/prototype/styles.css` and map onto the existing MUI theme.

## Colour

| Token | Dark | Light | Use | MUI key |
|---|---|---|---|---|
| bg | `#17132A` | `#EEEAF7` | Page | `background.default` |
| panel | `#241E3F` | `#FFFFFF` | Posts, side panels | `background.alt`, `background.paper` |
| raised | `#30284F` | `#FFFFFF` | Menus | custom `raised` |
| ink | `#F3EFFA` | `#221A3D` | Text | `text.primary`, `neutral.dark` |
| mute | `#B1A8C9` | `#5F5679` | Secondary text | `text.secondary`, `neutral.medium` |
| line | `#3B3260` | `#DAD2EA` | Dividers | `divider` |
| field | `#7F759D` | `#857B9F` | Input and outlined button borders | `neutral.main` |
| well | `#1D1834` | `#FFFFFF` | Input background | custom `well` |
| select | `#352D56` | `#E2DAF3` | Hover, current page, disabled | `neutral.light`, `action.hover` |
| accent | `#FFB07C` | `#FFA869` | Main button **fill only** | `primary.main` |
| accent hover | `#FFC49C` | `#FF964C` | Main button hover | `primary.dark` |
| on accent | `#2B1408` | `#2B1408` | Text on the main button | `primary.contrastText` |
| link | `#FFB07C` | `#97400F` | Links, text buttons, current tab | custom `link` |
| like | `#FF7F9A` | `#C21F4E` | Liked heart and count | custom `like` |
| danger | `#FF9C93` | `#B0212F` | Errors, remove on hover | `error.main` |
| danger ground | `#46223B` | `#FCE7EA` | Error notice | `error.light` |
| notice ground | `#2A3A52` | `#E2EAF8` | Neutral notice | `info.light` |
| focus | `#FFB07C` | `#5A3FC0` | Focus ring | custom `focus` |

**Do not use accent as a text colour.** On white it is 1.90:1. Use `link`.

**Contrast, computed.** Text needs 4.5, borders and focus rings need 3.

| Pair | Today (light) | Dusk dark | Dusk light |
|---|---|---|---|
| Text on panel | not measured | 13.91 | 16.37 |
| Secondary text on panel | 2.52 | 6.99 | 6.79 |
| Secondary text on page | not measured | 8.01 | 5.74 |
| Link on panel | 1.76 | 8.82 | 6.87 |
| Main button text | not measured | 9.74 | 9.17 |
| Disabled button text | n/a | 5.61 | 5.03 |
| Liked count on panel | n/a | 6.57 | 5.83 |
| Error on its ground | n/a | 6.72 | 5.72 |
| Input border on panel | n/a | 3.70 | 3.94 |
| Focus ring on page | n/a | 10.11 | 6.11 |

## Type

**Sora**, one variable font, replaces Rubik.

| Role | Size / line | Weight |
|---|---|---|
| Page heading (h1) | 34 / 40, phones 25 to 28 | 600 |
| Create account heading | 28, phones 24 | 600 |
| State heading | 22 / 30 | 600 |
| Section heading (h2) | 17 / 23 | 600 |
| Post text with a photo | 18 / 28, phones 17 | 400 |
| Post text without a photo | 23 / 32, phones 21 | 400 |
| Body and buttons | 16 / 25 | 400, 600 |
| Small | 14 / 21 | 400 |
| Wordmark | 21 | 700 |

Phone tab labels are 13. Post text stops at 62 characters a line. Sentence case everywhere.

## Space, shape, depth

- **Space:** 4, 8, 12, 16, 24, 32, 48, 72.
- **Radius:** 10 for inputs and small controls, 16 for buttons and menus, 24 for panels, 28 for the login panel. Portraits are round.
- **Shadow:** only on things that float: menus, messages and the login panel.
- **Breakpoints:** 600 and 1080. MUI's `sm` is already 600; set `lg` to 1080.

## Components

| Component | Rules |
|---|---|
| Button | 46px high. Filled for the one main action, outlined for the rest, text for minor. Disabled takes the select colour and no hover |
| Icon button | 46 by 46, always has an accessible name |
| Input | Label above, 50px high, 1.5px border. The error sits under its own field |
| Post | Photo, person with place and date, text, actions. Without a photo it starts at the person |
| Photo | Wide photos fill 16:10 (4:3 on phones). Tall ones are shown whole over a blurred copy of themselves, up to 4:5 on phones |
| Portrait | Round, cropped towards the face. Initials when there is no picture |
| Profile header | A blurred copy of the person's newest photo. Plain when they have none |
| Menu | Real menu with arrow keys and Escape |
| Sheet (phone) | Rises from the bottom. Closes by button, backdrop or Escape |
| Message (toast) | One at a time, bottom centre, in the opposite mode's colours so it stands out. Undo when something can be reversed |
| Notice | Inline block for form-level messages |
| Loading placeholder | Same shape as the content it replaces |
| State panel | What happened, what to do, one button |
| Table | None exists in Postrest, so none is defined |

**Focus:** 3px outline, 2px away from the control. Text boxes show it on the border.

**Mode switch:** one button in the top bar. It shows a sun in dark mode and a moon in light mode, and is named for what it does: "Switch to light mode".
