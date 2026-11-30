---
version: alpha
name: Brieflet
description: "The unread counter: 148 messages become four lines you can check"
colors:
  primary: "#111214"
  surface: "#FFFFFF"
  text: "#111214"
  muted: "#5D6068"
  border: "#E3E4E8"
  panel: "#16171A"
  badge: "#E5372B"
typography:
  display:
    fontFamily: Archivo
    fontSize: 96px
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: -0.02em
    fontVariation: "'wdth' 75"
  counter:
    fontFamily: Archivo
    fontSize: 220px
    fontWeight: 800
    lineHeight: 0.9
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 62"
  body:
    fontFamily: Archivo
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: 6px
  lg: 12px
spacing:
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  section: 128px
motion:
  feedback:
    duration: 150ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  count:
    duration: 700ms
    timingFunction: cubic-bezier(0.33, 1, 0.68, 1)
---

# Brieflet design direction

Example for unslop. Brieflet is a fictional product; every name and number on the page is sample data.

A first version took "editorial" as its direction and came out as the tasteful default (off-white paper, a serif
headline, mono metadata, uppercase labels, a red accent). This version takes its direction from the product's world.

## Overview

- **Who it's for:** team leads back from a day off or a week of meetings, facing a channel with 150 unread messages.
- **The one action:** connect a workspace and get a first brief.
- **What makes it different:** every line of the brief links to the messages it came from.
- **From the product's world:** the unread counter and the "new messages" divider every chat app has.
- **Direction:** Swiss and systematic, built around that counter: one condensed grotesk, a dark product panel, white
  page, the badge red as the only colour.
- **Signature moment:** the counter drops from 148 to 0 as the brief writes its four lines, each line taking away the
  messages it covers.
- **Personality:** brisk, plain-spoken, trustworthy. Not cute, not hyped, not decorative.

## Colors

White page and near-black ink. The only colour is the unread-badge red (`#E5372B`): the counter, the line waiting on
you, and the "new messages" dividers. The primary button is ink, so red always means "unread" or "needs you".

Dark panels with a single bright accent are common in generated interfaces, so this needed a reason. The reason is the
product: red is the unread badge, and it appears only where something is unread or needs you.

## Typography

Archivo for everything, using its width axis: condensed and heavy for the counter and headlines, normal width for
reading. Numbers use tabular figures so the counter doesn't jump while it counts.

## Layout

12-column grid, 1200 px maximum. Hero: headline left (7 columns), pitch and actions right (5). The product panel runs
full width below. Each later section opens with the "new messages" divider, shows a working piece of the product and
changes layout: a brief you can open (split), a table of what piled up against what you read (full width), the
empty state (one dark line), two plans.

## Elevation & Depth

Flat. Depth comes from contrast: the dark panel on the white page. No shadows.

## Shapes

6 px for buttons, 12 px for the panel. The motif is the divider: a red label and a red rule across the column.

## Motion & Micro-interaction

When a brief line appears, the counter drops by the messages it covers, so the visitor sees four lines replace 148
messages. Runs once when the panel is on screen, holds while the pointer is over it, and shows "0 unread" with reduced
motion.

## Voice & Content Strategy

Plain and specific. Headline: "Missed the thread? Read the brief." Button: "Connect your workspace". No customer
counts or logos until they are real.

## Components

Plain HTML and CSS for this example. In a product, take buttons, inputs and dialogs from a component library and
apply these tokens.

## Do's and Don'ts

- Do: show a believable thread and brief; make every number add up (52 + 38 + 21 + 37 = 148); keep red for unread.
- Don't: serif headlines, mono metadata, uppercase eyebrows, gradients, glows, emoji icons, feature cards.
