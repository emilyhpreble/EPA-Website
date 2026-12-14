---
name: Emily Preble Auctions
description: Benefit auctioneer and fundraising consultant
colors:
  plum: "#321426"
  plum-deep: "#220d19"
  coral: "#dd5037"
  coral-dark: "#be422b"
  coral-text: "#b7361f"
  olive: "#9a9243"
  olive-text: "#6b652b"
  cream: "#eae5d6"
  cream-light: "#f5f2e7"
  ink: "#1a1a1a"
  muted: "#6b6258"
  rule: "#dcd5c3"
typography:
  display:
    fontFamily: "LouizeDisplay, Georgia, serif"
    fontWeight: 400
    lineHeight: 1.28
    letterSpacing: "-0.03em"
  hero:
    fontFamily: "LouizeDisplay, Georgia, serif"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontWeight: 300
    lineHeight: 1.3
rounded:
  pill: "9999px"
components:
  button-primary:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    padding: "16px 40px"
  button-primary-hover:
    backgroundColor: "{colors.coral-dark}"
---

## Overview

An editorial studio: the look of a well-designed magazine about philanthropy. Sophisticated, warm, and human. It should never look like a SaaS dashboard, a template, or AI output. Light theme only, on cream. Full-bleed purple pattern sections are the dark moments. Tokens live in the `@theme` block of `app/globals.css`.

## Colors

- **Plum `#321426`** is the ink and the brand ground: header, pattern floods, headlines.
- **Coral `#DD5037`** is the single accent: calls to action, one big number, anything that says "look here." Always solid. Never tinted toward pink or red. Brand coral on cream or white is too light for small text (3.2:1): small coral words on light grounds use coral-text `#B7361F` (4.7:1 on cream), and small text on a coral button uses coral-dark with cream-light. Coral on plum stays brand coral. Buttons with cream labels at 19px bold pass as large text.
- **Olive `#9A9243`** means growth and "on track." Use olive-text `#6B652B` for small green text (4.7:1 on cream); brand olive is only 2.5:1 on cream.
- **Cream `#EAE5D6`** is the page.
- Color carries meaning the same way everywhere and never carries it alone.

## Typography

- **Louize Display** for headlines only, italic by default (`.display-headline`), upright via `.display-headline-upright`. Never small, never faux bold. Never substitute another serif.
- **Albert Sans** (300 body, up to 600) for everything else. Body text 16px or larger.
- `text-wrap: balance` on headings and `pretty` on paragraphs. No headline leaves one word alone on its last line.
- Sentence case for headings, labels, and body. No eyebrows, kickers, or tracked small caps above titles.
- **Buttons are ALL CAPS and one size**, every one: 14px Albert Sans semibold, tracking 0.05em. That covers pills, tool buttons, toggles, and the strategy-call buttons. Buttons printed inside guide pages use 10.5pt (14px on screen). Underlined text links stay in sentence case.

## Layout

One idea per section: a title that states the point, a sentence or two, then the evidence. Generous cream space. Vary the rhythm between sections so no layout repeats on every screen. Stack competing findings in rows rather than setting headlines side by side.

## Shapes

Square and flat. Pill buttons are the one rounded form.

## Components

- **Pattern flood** (`.pattern-flood`): solid plum with `/images/pattern-purple.png` as one cover-sized placement.
- **Wordmark:** "Emily Preble" upright, "*Auctions*" italic, in Louize.
- **Primary button:** solid coral-button `#D74025` pill, white text, ALL CAPS, 14px (4.5:1). Brand coral with cream text fails at 14px (3.2:1); `#D74025` is the brightest orange that passes with white. Hover darkens slightly. A second button beside it is a plum outline pill.

## Do's and Don'ts

- Do let one coral element lead each view.
- Don't use cream rounded cards, tiles, pills as labels, or badges.
- Don't use callouts with a colored rule down the left side.
- Don't use gradients, glassmorphism, neon, or startup styling.
- Don't use stock photos.
- Don't add credential lines, contact footers, or footer dividers.
