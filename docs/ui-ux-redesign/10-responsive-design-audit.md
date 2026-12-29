# 10. Responsive design audit

Checked at 1440, 1280, 768 and 390, plus 1080, 1000, 600, 360 and 320 for the proposal.

## Today

| Width | Sideways scroll | Findings |
|---|---|---|
| 1440 | None | Three columns. Six posts make a 4,832px page |
| 1280 | None | Same, narrower |
| 768 | None | Gets the phone layout stretched: a full-width profile card, then photos up to the full column. Six posts make 6,149px |
| 390 | None | Profile card fills most of the first screen; friends missing from home; menu of unlabelled icons |

The app switches at 1000px in JavaScript, so a tablet and a phone share one layout. On the feed, 33 of the controls at 390px are smaller than 44px in at least one direction.

## Dusk

| Range | Navigation | Layout |
|---|---|---|
| 1080 and up | Top bar with words | Feed (up to 760) and one 300px side column |
| 600 to 1079 | Bottom bar with four labelled tabs | One column, up to 760 |
| Under 600 | Bottom bar | One column, tighter padding, taller photos |

**Phone-specific, not just smaller**
- The feed starts at the composer. Your details move to the Profile tab.
- Friends open in a bottom sheet, which restores a feature phones lack today.
- Profile friends become a strip you swipe sideways.
- The friend button spans the full width.
- Photos grow from 16:10 to 4:3, and tall ones to 4:5, because width is scarce and height is not.
- Registration goes to one field per row, except first and last name.
- Below 1080 the sponsor panel is hidden, because there is no side column to hold it.

| 390 feed | 390 friends | 390 profile, light |
|---|---|---|
| ![](previews/redesigned/home-390.jpg) | ![](previews/redesigned/states/home-friends-390.jpg) | ![](previews/redesigned/profile-other-390-light.jpg) |

| 768 feed, light | 768 profile |
|---|---|
| ![](previews/redesigned/home-768-light.jpg) | ![](previews/redesigned/profile-other-768.jpg) |

**Checks run on the prototype**
- No sideways scroll on any page at any of the nine widths, or in any state.
- Every button and navigation link is at least 44px high, in both modes. Links inside sentences, such as "Create one", are text height.
- Inputs use 16px text or larger, so iPhones do not zoom on focus.

**Not checked:** real phones, Safari and Firefox.
