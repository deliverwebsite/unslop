---
version: alpha
name: Ledgerline
description: "The aged-receivables report: overdue money sorted by how late it is"
colors:
  primary: "#1A1C1E"
  surface: "#FFFFFF"
  page: "#F7F8F8"
  text: "#1A1C1E"
  muted: "#5B6168"
  border: "#E2E5E8"
  stamp: "#A8321F"
typography:
  title:
    fontFamily: Public Sans
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: Public Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'tnum'"
rounded:
  sm: 4px
  md: 6px
  lg: 8px
spacing:
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
---

# Ledgerline design direction

Example for unslop. Ledgerline is a fictional product; every name and number on the page is sample data.

## Overview

- **Who it's for:** the person at a small studio who chases unpaid invoices on Monday mornings.
- **The one action:** see what is late and what happens next, then act on the worst one.
- **What makes it different:** it sends the reminders itself and shows the schedule for each invoice.
- **From the product's world:** the aged-receivables report every bookkeeper already reads, with money sorted into
  not yet due, 1–30, 31–60 and 61+ days late.
- **Direction:** dense tool. Memorable through clarity and speed, not decoration.
- **Signature moment:** the aging bar. Its segments are sized by each bucket's share of the money, so the bar is the
  report, and choosing a segment filters the table.
- **Personality:** steady, matter-of-fact, on your side. Not alarming, not cheerful, not "fintech".

## Colors

Cool greys that get darker as money gets older. One accent, a rubber-stamp red, means one thing: 61+ days late. The
primary button is ink.

## Typography

Public Sans, a plain sans made for forms and figures, with tabular numbers everywhere so amounts line up.

## Layout

App shell: a quiet text sidebar and a 1120 px content column. The aging bar sits above the table it filters. Amounts
and days are right-aligned in one format ($0,000.00).

## Elevation & Depth

Flat. Surfaces are separated by hairlines, not shadows.

## Shapes

4 px for bar segments, 6 px for controls, 8 px for the table.

## Motion & Micro-interaction

None on purpose. In a tool opened every day, filtering should be instant. Segments show their pressed state with an
inset outline.

## Voice & Content Strategy

Plain, specific, calm about money. The title names the screen ("Outstanding invoices"), not the user. Every reminder
line says what happens next and when.

## Components

Plain HTML and CSS for this example. In a product, take the table, buttons and navigation from a component library
and apply these tokens.

## Do's and Don'ts

- Do: make the numbers add up; right-align figures; keep red for 61+ days late; say what happens next.
- Don't: stat cards with percentages, greetings, emoji in navigation, gradients, glows, centred table columns.
