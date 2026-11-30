---
version: alpha
name: "[Product name]"
description: "[One line: the design direction, e.g. 'Swiss and systematic: real data as the visual, one sans, one accent']"
colors:
  primary: "#1C1B19"
  surface: "#FAFAF8"
  text: "#1C1B19"
  muted: "#6B6862"
  accent: "#C2410C"
  border: "#E4E2DD"
typography:
  display:
    fontFamily: "[Display face, chosen for a reason]"
    fontSize: 96px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.03em
  heading:
    fontFamily: "[UI face]"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.01em
  body:
    fontFamily: "[UI face]"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: 4px
  md: 8px
  lg: 16px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  section: 128px
motion:
  feedback:
    duration: 150ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  entrance:
    duration: 400ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
---

# [Product name] design direction

Fill this in before building the first screen, then keep it up to date. Coding agents read it before every page, so
the site keeps one point of view instead of drifting back to defaults. The values above are starting points: replace
every one with a decision. Format: DESIGN.md (tokens above, rationale below). Written with unslop.

## Overview

- **Who it's for:** [the person, their situation, what they are trying to get done]
- **The one action:** [what they should do on this site]
- **What makes it different:** [the specific thing no competitor can claim]
- **From the product's world:** [an object, interface or ritual users already know, e.g. "the unread counter",
  "a departures board". This is the motif the page is built around]
- **Direction:** [pick one: product showcase, editorial, Swiss and systematic, refined raw, tactile, playful, dense
  tool] because [reason tied to the product]. Borrowed detail, at most two: [e.g. editorial pull quotes]
- **Signature moment:** [the one memorable thing, e.g. "the order list fills itself as the hero plays a real day"]
- **Personality in three words:** [e.g. brisk, blunt, helpful], and three it is not: [e.g. cute, loud, corporate].
  Choose words a competitor couldn't also use about themselves.

## Colors

Neutral base plus one accent. Say what the accent is for (the main action, the selected state) and why this colour
fits the product. Name the dark-mode tokens separately; don't invert.

## Typography

Name the display and UI faces and why each fits. Use only the steps of the scale above. Headlines tight and short;
body 16–18 px at 60–75 characters per line; tabular figures for numbers that change.

## Layout

Grid (columns, gutter, max width) and how sections vary in rhythm. Where the grid is broken on purpose, and the one
place it happens. How much of the hero is empty space.

## Elevation & Depth

How depth is shown: layering (the image overlaps the headline), one light direction, grounded shadows, or flat with
rules. Not a drop shadow on every box.

## Shapes

Which radius goes where (buttons, inputs, cards, images), and the rule for nested corners: inner = outer − padding.
Any motif taken from the product (a shape, a line, a unit of measure) and where it repeats.

## Motion & Micro-interaction

The signature motion and its job: "When ___ happens, ___ moves, so the visitor understands ___." Every interactive
element has hover, press, focus and disabled states. Reduced-motion users get a complete still state.

## Voice & Content Strategy

How the product talks, with one example headline and one example button. Real figures only; mark any gap as
`[real figure]`. Words this product never uses: [list, plus the unslop banned phrases].

## Components

Which library the components come from, and which tokens customise it so it looks like this product, not the
library's demo. List the components every page reuses.

## Do's and Don'ts

- Do: [three things to adopt, taken from the direction]
- Don't: [three things to avoid, e.g. "no stat row of cards in the hero", "no gradient text", "no sparkle icons"]
- Run `npx @deliverwebsite/unslop lint` before calling a page done.
