# 05. Browser design research

Visited in Chrome on 26 December 2026. All captures are in the gallery under **References**. Behance, Lapa Ninja, Codrops and Letterboxd refused an automated browser; they were not forced and nothing is claimed about them. Observations cover public, logged-out pages only.

## Same field: social networks

| Reference | What makes it work | Use in Postrest | Do not copy |
|---|---|---|---|
| [Bluesky profile](https://bsky.app/profile/bsky.app) | Name, facts and **one** filled button; posts begin right after | Profile header with one friend action (issues 5, 16) | Tabs, follower counts, suggestions: no such features here |
| [Mastodon explore](https://mastodon.social/explore) | Date beside every name, quiet chrome | Dates on posts (19) | Its density and icon rows |
| [Mastodon profile, phone](https://mastodon.social/@Mastodon) | Full-width action button | Phone profile (11) | Two stacked bottom bars |
| [Tumblr explore](https://www.tumblr.com/explore/trending) | Three columns where the middle clearly leads; every nav item has a word | Labelled navigation (8, 12) | Loud multi-colour tiles |
| [Tumblr log in](https://www.tumblr.com/login) | A small plain form in a strong setting | Login keeps all atmosphere outside the fields | Fields placed straight on a photo: Dusk uses a nearly solid panel |
| [Pixelfed](https://pixelfed.org/) and [Mastodon home](https://joinmastodon.org/) | A short, blunt promise as the headline | The existing tagline becomes the headline | Marketing sections: Postrest has no landing page |
| [Substack](https://substack.com/) | Author and date first on each card | Post header order | Carousels |

![](previews/references/bluesky-profile.jpg)

## Same idea: post

[Postcrossing](https://www.postcrossing.com/) is a community built on real postcards. Its stamp motif and airmail stripe are instantly understood. It also shows the risk: stripes, illustration, tilted photos and a decorated logo all compete.

**Outcome:** this fed the first, postal proposal, which was not chosen. One lesson carried over to Dusk: allow a single flourish and keep the rest quiet.

![](previews/references/postcrossing.jpg)

## Interaction and components

| Reference | Takeaway | Decision |
|---|---|---|
| [shadcn/ui Empty](https://ui.shadcn.com/docs/components/empty) | What happened, why, next step | Pattern for every empty and error state (1, 3, 27) |
| [MUI transitions](https://mui.com/material-ui/transitions/) | Collapse, Fade, Grow and Slide already ship with the app | Use these; add nothing |
| [Motion: accessibility](https://motion.dev/docs/react-accessibility) | Under reduced motion, drop movement and keep simple fades | Rule in doc 09 |
| [Motion](https://motion.dev/), [GSAP](https://gsap.com/), [Rive](https://rive.app/) | Strong for complex scenes | Not needed for eight small transitions |
| [21st.dev](https://21st.dev/), [Magic UI](https://magicui.design/), [React Bits](https://www.reactbits.dev/), [Hover.dev](https://www.hover.dev/), [shadcn/ui](https://ui.shadcn.com/) | Mostly built for Tailwind | Would add a second styling system beside MUI |
| [60fps](https://60fps.design/) | Collection of small app interactions | Browsed; no single interaction taken |

## Showcases

[Awwwards](https://www.awwwards.com/websites/social-media/), [Dribbble](https://dribbble.com/search/social-feed), [Siteinspire](https://www.siteinspire.com/), [Curated](https://www.curated.design/), [Are.na](https://www.are.na/) and [Cosmos](https://www.cosmos.so/) were useful mostly as a warning. Showcase sites are built to be seen once; a feed is opened daily. Dribbble's social feed results look alike: round avatars, soft cards, one bright accent. That is what Postrest looks like today. Dusk keeps round portraits and panels, and sets itself apart with edge-to-edge photos, portraits resting on them, and its own colour pair. From Are.na and Siteinspire comes the opposite lesson: plain type, set confidently, is enough.
