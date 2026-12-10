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
  call:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 500
    lineHeight: 1.375
    letterSpacing: "-0.015em"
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
  photo: "4px"
  focus: "6px"
  panel: "8px"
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
  section-menu-button:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  section-menu-panel:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.panel}"
    padding: "8px"
    width: "240px"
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
    width: "32rem"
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

Density is calm and editorial: a single reading column of 40rem at 17 to 18px, with chapters paced like a story rather than stamped from one template. The route map draws as the reader scrolls on every screen: pinned in the right column on wide screens, a compact strip in the sticky header below 1024px. Structure comes from thin rules, never from cards, panels or shadows. The two photographs are plain evidence: square-ish corners, a hairline ring, no lift.

The world refuses the charity-site default (warm photos as decoration, hearts, a donate button) and the dark data-journalism opposite. Numbers are small and real, shown plainly as bags and bars.

Motion is functional and closed: the hero's three-beat rise (title, then lines at 250ms, 550ms and a slower 1600ms third line at 1100ms), the route line drawing with the story, hours bars growing by width as they enter (the teal one over a longer range), bags dropping into the row in staggered groups, and the header progress bar on the root scroll timeline. All of it lives inside `prefers-reduced-motion: no-preference`, the scroll-linked parts also need `animation-timeline` support, and content is visible by default.

**Key Characteristics:**
- One accent, teal, reserved for the journey and the slow part.
- Station dots (ringed circles) belong to process diagrams only: the route map and the flow diagram.
- Thin cool rules instead of containers; nothing on the page casts a shadow.
- Heavy, tightly tracked display type over a relaxed 1.7 line-height body.
- Chapter rhythm varies with the story: open, steady, slow, tight, back matter.
- Motion is functional and scroll-linked, exponential ease-out, and content is fully visible without it.

## Colors

A cool, nearly colorless paper-and-ink palette with one deep teal that means "the donation's path".

### Primary
- **Route Teal** (`line`): the drawn route line and its reached station dots, Sort in the flow diagram, the Sorting bar in the hours chart, the hero's third line ("The slow part comes afterwards."), the header progress bar, and the changed-questions column head and its numbers. That last use is intentional: the changed questions are where the story turns, so they carry the line's color. Functional uses: the focus ring and text selection.

### Neutral
- **Cool Paper** (`ground`): the page background, the header, the Sections menu panel, the hollow fill of unreached and ordinary station dots.
- **Graphite Ink** (`ink`): headings, the hero, the opening story and call to action, usable bags, the non-slow hours bars, "Question N" labels, strong phrases, reference links. Body prose sits at ink 90%.
- **Slate Muted** (`muted`): captions, the byline, nav links at rest, the starting-questions column, unusable (dashed) bags, the map's detail labels and unreached station names, list numbers, the footer.
- **Mist Rule** (`rule`): hairline dividers, the header bottom border (at 70%), the photo ring, the Sections menu borders, link underlines at rest, the dotted unreached track under the route line, unreached station rings, the scrollbar thumb.

### Named Rules
**The One Line Rule.** Teal marks the journey, the slow part, the changed questions and where the reader is. If a teal element is not on the route, about Sort, the changed questions or progress, it should be ink.

**The Slow Part Rule.** Whatever represents sorting gets the emphasis: filled and larger dot, teal, extra space. Nothing else on a diagram is filled teal.

## Typography

**Display Font:** Schibsted Grotesk (with ui-sans-serif, system-ui), self-hosted variable woff2, weights 100 to 900
**Body Font:** Schibsted Grotesk, same file

**Character:** One grotesk carries everything. Weight and tracking do the work: bold and tight at display sizes, regular and open in the reading column.

### Hierarchy
- **Display** (700, clamp 2.75rem to 6rem, 0.95, -0.04em): the hero title only, balanced.
- **Headline** (700, -0.035em, balanced): chapter titles, sized by the chapter's pace. Open, steady and slow chapters use 2.25rem mobile to 3.75rem from md; tight chapters 1.875rem to 3rem; back matter (Sources) 1.5rem.
- **Lede** (500, clamp 1.5rem to 2rem, 1.25, -0.02em): the three hero lines.
- **Call** (500, 1.5rem mobile to 2.25rem from md, 1.375, -0.015em): the closing call to action. After the hero it is the largest text on the page.
- **Emphasis** (1.25rem mobile to 1.5rem from md): the bag-count finding at 500, and the opening Forester story at 400 with a 1.625 line-height, both in full ink.
- **Title** (600, 1.25rem, tight tracking): numbered change items. Smaller sub-heads ("Limits", column heads) are 600 at body size.
- **Body** (400, 1.0625rem mobile to 1.125rem from md, 1.7): all prose, inside a 40rem column (about 70ch). Paragraphs 20px apart. Paragraphs, list items and captions use `text-wrap: pretty`.
- **Label** (400, 0.875rem): figure captions, header nav, the Sections menu button, "Question N" lines (the label itself 600 ink, the question muted), footer. Strip station names are 0.75rem 600.

Column heads in The questions are the paper's own sentences, not invented labels. Numbered lists set their numbers as 600 tabular-number spans in a 1.5rem column, never as list markers. References render as APA: titles in italics, URLs as ink links with a rule underline (4px offset) that turns ink on hover; Sources sits at 1rem with a hanging indent.

### Named Rules
**The Weight Not Size Rule.** Hierarchy steps through weight (400, 500, 600, 700) and tracking before adding new sizes. Numbers use tabular figures.

## Layout

A centered 72rem (`max-w-6xl`) frame with 24px gutters, 40px from md (768px). From lg (1024px) it splits into a reading column (up to 40rem) and a route-map column, 64px apart; the vertical route map sits sticky 96px from the top at up to 40rem tall. Below lg the page is one column and the route map moves into the sticky header as a horizontal strip, so the line is visible on every screen.

The hero is top-aligned, not vertically centered: 64px above the title (112px from md), 40px to the lede, 40px to the byline, and the first chapter follows within the first scroll.

Chapters set their own pace (top space, title size, space from title to body, space between blocks):
- **Open** (The problem): 64px / 96px from md, 40px to body, 48px blocks.
- **Steady** (The questions, Before you donate): 112px / 160px, 40px, 48px blocks.
- **Slow** (What I found): 144px / 224px, 96px / 144px below, 48px to body, 64px / 96px blocks. The findings get the most air because they are the slow part.
- **Tight** (Every side, What I'd change): 80px / 112px, smaller title, 32px to body, 40px blocks.
- **Back** (Sources): 128px / 192px of margin, then a 1px rule, 40px, a 1.5rem title, 1rem text, 32px blocks.

From md, labeled blocks and the change list switch to a two-column label grid (10rem or 12rem labels) and the questions sit in two columns. The call to action is set off by 32px (64px from md) of extra space.

The sticky header's title row is 56px tall. From lg it holds the full section nav. Below lg it holds a Sections menu, and a second 56px row carries the route strip. Anchors offset by 96px so titles clear the header. The footer is a ruled row: the title linking back to the top, and the byline.

## Elevation & Depth

Flat, with no shadows anywhere. Depth comes from tone (ground vs ink) and hairline rules. The sticky header is solid ground with a rule; nothing is translucent. Rings (the photo's 1px rule ring, Sort's 8px teal halo at 15%) are flat outlines, not lift.

### Named Rules
**The Paper Rule.** Text, photos and diagrams sit on the ground, never in raised boxes. If something needs grouping, give it a rule above it and a label beside it.

## Shapes

Round where it is a mark, square where it is structure. Station dots, bars and the skip link are fully round (pill), and so is the Sections menu button. Photos are 3:4 evidence with a slight 4px radius and a 1px rule ring. The Sections menu panel is the one bordered surface: 1px rule, 8px radius, ground fill, no shadow; its items take 6px corners on hover. Rules are 1px straight lines with square ends. The focus ring is a 3px teal outline, 3px offset, with a 6px radius.

## Components

### Progress Header
Quiet wayfinding that stays out of the story.
- **Shape:** full-width sticky bar, solid ground, 1px rule bottom border. A 56px title row; below lg a second 56px row carries the route strip (see Route Map).
- **Content:** the title as a home link (600, tight); from lg an ordered list of the seven chapter links in label type, muted at rest, ink on hover, ink and 600 for the current one (`aria-current="step"`).
- **Progress bar:** a 2px teal bar along the header's bottom edge, scaled from the left. With scroll-driven animation support it tracks the root scroll; otherwise it steps per section with a 500ms transform transition.

### Sections Menu
The header nav below 1024px, built on native `details`/`summary`.
- **Button:** a 1px rule pill in label type, ink text, 6px by 12px, showing "Sections" at the top and the current chapter's name after; a small chevron flips when open. The border turns ink on hover.
- **Panel:** 240px wide, right-aligned under the button, ground fill, 1px rule border, 8px radius, 8px padding, no shadow. Links are muted, 10px by 12px, with a 40% rule fill and ink text on hover; the current one is ink and 600. Choosing a link closes the menu.

### Route Map (signature)
The donation's journey, drawn by scroll. One component in two orientations, sharing the five stops (Stores, Pickup, Sort, Storage, Families), the four-turn coil just past Sort, and the same scroll keys, so both draw in step with the reading.
- **Track:** the full route in rule, dotted, so the unreached path is visible.
- **Line:** the same path in teal, round caps and joins, revealed with stroke-dashoffset. Stores draws on load over 1400ms ease-out; after that, scroll updates ease over 150ms.
- **Timing:** scroll keys pin lengths to anchors. The line reaches Pickup by The questions, Sort by What I found, finishes the coil at the hours chart, reaches Storage at Every side and Families at the end of the call to action.
- **Stations:** circles on the line, Sort larger. Unreached: ground fill, rule ring. Reached: filled teal, with a 500ms color transition. Names are 600, ink when reached and muted before.
- **Vertical (lg and up):** a 240 by 640 viewBox pinned in the right column. Track 3px dotted `1 10`, line 5px, coil amplitude 30, stop radius 9 (13 for Sort) with a 5px stroke. SVG labels beside each dot: name at 17px, detail line at 14px muted; Sort's label sits further out to clear the coil.
- **Horizontal (below lg):** a 360 by 28 viewBox in a 28px band, with the names as HTML text (0.75rem, 600) in a 20px band underneath, all inside the header's second row with 24px side padding. Track 2px dotted `1 6`, line 3px, coil amplitude 9, stop radius 4.5 (6.5 for Sort) with a 3px stroke. The first name is start-aligned, the last end-aligned, the rest centered on their dot.
- **Reduced motion:** the line is drawn in full and every station shows reached, in both orientations.

### Flow Diagram
The same journey inline, as an ordered list: a column on phones, a row from sm. Ordinary steps get a 16px hollow dot (4px teal ring on ground) and an 18px 500 ink label. Sort gets a 24px filled teal dot with an 8px teal halo (15%) and a 600 teal label.

### Labeled Block
A 1px rule, then a 600 ink heading (no bullet or ring) beside the prose in a 10rem column from md, stacked below md.

### Hours Chart
A definition list of three rows: muted label in a 7.5rem column, then a 16px pill bar scaled to the longest value (80% max) and a 600 tabular value. Plain hours are ink; "at least" hours are teal with the last 15% masked to a fade, so "6h+" reads as open-ended.

### Bag Row
Thirteen bag icons in one 13-column row (max 44rem, 6px gaps, 12px from md). Each bag is a tied trash bag: a round body with a knot and two ears. Usable bags are solid ink; the rest are muted, unfilled, dashed outlines. Exposed to assistive tech as one image with the count as its label.

### Photo Figure
Evidence, not decoration: a 3:4 image up to 32rem wide, 4px radius, a 1px rule ring, no shadow, lazy-loaded, with its caption 12px below in muted label type. The caption is also the alt text.

### Change List
Numbered items between rules (top, bottom and between). Muted tabular number, 600 title, reason prose beside it from md.

### Skip Link
Hidden until focused, then a fixed ink pill top-left with white text.

## Do's and Don'ts

### Do:
- **Do** keep teal to the route, its reached stations, Sort, the changed questions, progress, focus and selection.
- **Do** keep the route line on screen at every width: pinned vertical map from 1024px, header strip below it.
- **Do** use station dots only inside process diagrams (the route map and the flow diagram): hollow ring for ordinary, filled and larger for the slow one.
- **Do** separate content with 1px rules and a side label rather than boxes.
- **Do** keep prose in the 40rem column at a 1.7 line-height, with display headings bold and tracked tight (-0.035em to -0.04em).
- **Do** pace chapters by their role in the story (open, steady, slow, tight, back) instead of repeating one spacing for all.
- **Do** show photos as evidence: 4px radius, 1px rule ring, a caption, no shadow.
- **Do** drive motion from scroll (view and scroll timelines, dashoffset), ease out exponentially (`cubic-bezier(0.16, 1, 0.3, 1)`), and only inside `prefers-reduced-motion: no-preference` with `animation-timeline` support. Content is visible by default.
- **Do** show figures as counts and proportional bars in ink, with tabular numbers.

### Don't:
- **Don't** add hearts, a donate button or warm decorative photography; the photos are evidence with captions.
- **Don't** switch to a dark data-journalism look; the ground stays cool light paper.
- **Don't** put prose or diagrams in cards, tinted panels or bordered boxes.
- **Don't** add a second accent color or a second typeface.
- **Don't** give anything a shadow, the Sections menu panel included.
- **Don't** use station rings as bullets, chips or decoration outside a process diagram.
- **Don't** add decorative reveals (fade-and-blur rises on headings, clip-path photo openings); motion must show the journey, a quantity or progress.
- **Don't** make any content depend on motion to appear; with reduced motion the line is fully drawn and everything is static.
