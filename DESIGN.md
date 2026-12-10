---
name: The Slow Part of Giving
description: A one-page story scroll where one teal line carries every donation from store to family and coils at Sort.
colors:
  ground: "#f4f6f8"
  ink: "#111418"
  muted: "#4b5563"
  rule: "#cbd5e1"
  line: "#0f766e"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 8vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.035em"
  lede:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  emphasis:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.6
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  focus: "6px"
  photo: "24px"
  pill: "9999px"
spacing:
  gutter-mobile: "24px"
  gutter: "40px"
  prose: "20px"
  block: "48px"
  column-gap: "64px"
  chapter-top-mobile: "112px"
  chapter-top: "160px"
components:
  progress-header:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    height: "56px"
  progress-bar:
    backgroundColor: "{colors.line}"
    height: "2px"
  section-link:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  section-link-current:
    textColor: "{colors.ink}"
  station-dot:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.pill}"
    size: "16px"
  station-dot-slow:
    backgroundColor: "{colors.line}"
    rounded: "{rounded.pill}"
    size: "24px"
  hours-bar:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "16px"
  hours-bar-slow:
    backgroundColor: "{colors.line}"
    rounded: "{rounded.pill}"
    height: "16px"
  photo:
    rounded: "{rounded.photo}"
  skip-link:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
---

# Design System: The Slow Part of Giving

## Overview

**Creative North Star: "The Line"**

The page is a process diagram you read. One teal stroke runs from Stores through Pickup to Sort, coils four times there, then straightens through Storage to Families. Everything else on the page is cool gray paper, near-black ink and a single grotesk, so the line and the few words it lights are the only color. Sort is the slow part, and the system says so twice: the line coils and slows there, and Sort is the one station drawn filled and larger.

Density is calm and editorial: a single reading column of 40rem at 17 to 18px with generous chapter breaks. The route map draws as the reader scrolls on every screen: pinned in the right column on wide screens, a compact strip in the sticky header on phones. Structure comes from thin rules and station dots, never from cards or panels. The two photographs are the only soft, rounded, shadowed objects on the page.

The world refuses the charity-site default (warm photos as decoration, hearts, a donate button) and the dark data-journalism opposite. Numbers are small and real, shown plainly as bags and bars.

**Key Characteristics:**
- One accent, teal, reserved for the journey and the slow part.
- Station dots (ringed circles) as the recurring mark, on the map, in the flow, beside labeled blocks and in the sides row.
- Thin cool rules instead of containers.
- Heavy, tightly tracked display type over a relaxed 1.7 line-height body.
- Motion is scroll-linked, exponential ease-out, and content is fully visible without it.

## Colors

A cool, nearly colorless paper-and-ink palette with one deep teal that means "the donation's path".

### Primary
- **Route Teal** (`line`): the drawn route line and its reached station dots, Sort in the flow diagram, the Sorting bar in the hours chart, the hero's third line ("The slow part comes afterwards."), the header progress bar, and the "Where I ended up" heading and its list numbers. That last use is intentional: the changed questions are where the story turns, so they carry the line's color. Functional uses: the focus ring and text selection.

### Neutral
- **Cool Paper** (`ground`): the page background, the header (at 85% with a blur), the hollow fill of unreached and ordinary station dots.
- **Graphite Ink** (`ink`): headings, the hero, emphasis text, usable bags, the non-slow hours bars, station-dot rings in the text column. Body prose sits at ink 90%.
- **Slate Muted** (`muted`): captions, the byline, nav links at rest, "Where I started", unusable (dashed) bags, the map's detail labels and unreached station names, list numbers.
- **Mist Rule** (`rule`): hairline dividers, the header bottom border (at 70%), the dotted unreached track under the route line, unreached station rings, the scrollbar thumb.

### Named Rules
**The One Line Rule.** Teal marks the journey, the slow part, the changed questions and where the reader is. If a teal element is not on the route, about Sort, the changed questions or progress, it should be ink.

**The Slow Part Rule.** Whatever represents sorting gets the emphasis: filled and larger dot, teal, extra space. Nothing else on a diagram is filled teal.

## Typography

**Display Font:** Schibsted Grotesk (with ui-sans-serif, system-ui), self-hosted variable woff2, weights 100 to 900
**Body Font:** Schibsted Grotesk, same file

**Character:** One grotesk carries everything. Weight and tracking do the work: bold and tight at display sizes, regular and open in the reading column.

### Hierarchy
- **Display** (700, clamp 2.75rem to 6rem, 0.95, -0.04em): the hero title only, balanced.
- **Headline** (700, 2.25rem mobile to 3.75rem desktop, -0.035em): chapter titles, one per rubric section, balanced.
- **Lede** (500, clamp 1.5rem to 2rem, 1.25, -0.02em): the three hero lines.
- **Emphasis** (500, 1.25rem mobile to 1.5rem desktop): the bag-count finding and the closing call to action, in full ink.
- **Title** (600, 1.25rem, tight tracking): numbered change items. Smaller sub-heads ("Limits", "Where I started") are 600 at body size.
- **Body** (400, 1.0625rem mobile to 1.125rem desktop, 1.7): all prose, inside a 40rem column (about 70ch). Paragraphs 20px apart.
- **Label** (400, 0.875rem): figure captions, header nav, footer byline. References and photo credits sit at 1rem with a hanging indent.

### Named Rules
**The Weight Not Size Rule.** Hierarchy steps through weight (400, 500, 600, 700) and tracking before adding new sizes. Numbers use tabular figures.

## Layout

A centered 72rem (`max-w-6xl`) frame with 24px gutters, 40px from the md breakpoint (768px). From md up it splits into a reading column (up to 40rem) and a route-map column, 64px apart; the vertical route map sits sticky 96px from the top at up to 40rem tall. Below md the page is one column and the route map moves into the sticky header as a horizontal strip, so the line is visible on every screen.

The hero fills the first viewport (up to 56rem tall), vertically centered. Each chapter opens with 112px (160px from md) of space above its title, then 40px to its body, with 48px between blocks inside. Labeled blocks and the change list switch to a two-column label grid (10rem or 12rem labels) from md.

The sticky header's title row is 56px tall; the section nav appears from lg, below that a single current-section label. Below md a second 56px row holds the route strip. Anchors offset by 96px so titles clear the header.

## Elevation & Depth

Flat. Depth comes from tone (ground vs ink) and hairline rules. Two exceptions: the sticky header is translucent ground with a medium backdrop blur, and photographs carry one soft drop shadow.

### Shadow Vocabulary
- **Photo lift** (`box-shadow: 0 24px 48px -24px rgb(17 20 24 / 0.35)`): figures only.

### Named Rules
**The Paper Rule.** Text and diagrams sit on the ground, never in raised boxes. If something needs grouping, give it a rule above it and a label beside it.

## Shapes

Round where it is a mark, square where it is structure. Station dots, bars, bag outlines' joins and the skip link are fully round (pill). Photos are 3:4 portrait with a generous 24px radius. Rules are 1px straight lines with square ends; there are no bordered containers. The focus ring is a 3px teal outline, 3px offset, with a 6px radius.

## Components

### Progress Header
Quiet wayfinding that stays out of the story.
- **Shape:** full-width sticky bar, ground at 85% with backdrop blur, 70% rule bottom border. A 56px title row; below md a second 56px row carries the route strip (see Route Map).
- **Content:** the title as a home link (600, tight); from lg an ordered list of the seven chapter links in label type, muted at rest, ink on hover, ink and 600 for the current one (`aria-current="step"`); below lg the current section's name in muted label type.
- **Progress bar:** a 2px teal bar along the header's bottom edge, scaled from the left. With scroll-driven animation support it tracks the root scroll; otherwise it steps per section with a 500ms transform transition.

### Route Map (signature)
The donation's journey, drawn by scroll. One component in two orientations, sharing the five stops (Stores, Pickup, Sort, Storage, Families), the four-turn coil just past Sort, and the same scroll keys, so both draw in step with the reading.
- **Track:** the full route in rule, dotted, so the unreached path is visible.
- **Line:** the same path in teal, round caps and joins, revealed with stroke-dashoffset. Stores and Pickup draw on load over 1400ms ease-out; after that, scroll updates ease over 150ms. Scroll keys pin lengths to section anchors so the coil at Sort draws while the reader is in the findings.
- **Stations:** circles on the line, Sort larger. Unreached: ground fill, rule ring. Reached: filled teal, with a 500ms color transition. Names are 600, ink when reached and muted before.
- **Vertical (md and up):** a 240 by 640 viewBox pinned in the right column. Track 3px dotted `1 10`, line 5px, coil amplitude 30, stop radius 9 (13 for Sort) with a 5px stroke. Labels set beside each dot: name at 17px, detail line at 14px muted; Sort's label sits further out to clear the coil.
- **Horizontal (below md):** a 360 by 52 viewBox in its own 56px header row, 24px side padding. Track 2px dotted `1 6`, line 3px, coil amplitude 9, stop radius 4.5 (6.5 for Sort) with a 3px stroke. Names only, at 12px under the line, no detail lines; the first is start-aligned, the last end-aligned, the rest centered on their dot.
- **Reduced motion:** the line is drawn in full and every station shows reached, in both orientations.

### Flow Diagram
The same journey inline, as an ordered list: a column on phones, a row from sm. Ordinary steps get a 16px hollow dot (4px teal ring on ground) and an 18px 500 ink label. Sort gets a 24px filled teal dot with a soft 8px teal halo (15%) and a 600 teal label.

### Station-Dot Labels
The dot as a bullet. Labeled blocks open with a 1px rule and a 600 ink heading led by a 12px ink ring (3px); the sides row is a ruled strip of 18px 500 names, each led by a 10px ink ring.

### Hours Chart
A definition list of three rows: muted label in a 7.5rem column, then a 16px pill bar scaled to the longest value (80% max) and a 600 tabular value. Plain hours are ink; "at least" hours are teal with the last 20% masked to a fade, so "6h+" reads as open-ended.

### Bag Row
Thirteen bag outlines in a single row (max 38rem). Usable bags are solid ink; the rest are muted, unfilled, dashed outlines. Exposed to assistive tech as one image with the count as its label.

### Photo Figure
A 3:4 portrait image, max 28rem wide, 24px radius, photo-lift shadow, lazy-loaded, with its caption below in muted label type. The caption is also the alt text.

### Change List
Numbered items between rules (top, bottom and between). Muted tabular number, 600 title, reason prose beside it from md.

### Skip Link
Hidden until focused, then a fixed ink pill top-left with white text.

## Do's and Don'ts

### Do:
- **Do** keep teal to the route, its reached stations, Sort, the changed questions, progress, focus and selection.
- **Do** keep the route line on screen at every width: pinned vertical map from 768px, header strip below it.
- **Do** mark any step in a process with a station dot: hollow ring for ordinary, filled and larger for the slow one.
- **Do** separate content with 1px rules and a side label rather than boxes.
- **Do** keep prose in the 40rem column at a 1.7 line-height, with display headings bold and tracked tight (-0.035em to -0.04em).
- **Do** drive motion from scroll (view and scroll timelines, dashoffset), ease out exponentially (`cubic-bezier(0.16, 1, 0.3, 1)`), and only inside `prefers-reduced-motion: no-preference` with `animation-timeline` support. Content is visible by default.
- **Do** show figures as counts and proportional bars in ink, with tabular numbers.

### Don't:
- **Don't** add hearts, a donate button or warm decorative photography; the photos are evidence with captions.
- **Don't** switch to a dark data-journalism look; the ground stays cool light paper.
- **Don't** put prose or diagrams in cards, tinted panels or bordered boxes.
- **Don't** add a second accent color or a second typeface.
- **Don't** give anything but photographs a shadow.
- **Don't** make any content depend on motion to appear; with reduced motion the line is fully drawn and everything is static.
