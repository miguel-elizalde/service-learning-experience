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
  illustration-label:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
rounded:
  photo: "4px"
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
    padding: "0 16px"
    height: "44px"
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
  illustration:
    textColor: "{colors.ink}"
    typography: "{typography.illustration-label}"
    width: "26rem"
  route-tag:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "24px"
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

Density is calm and editorial: a single reading column capped at 40rem at every width, at 17 to 18px, with chapters paced like a story rather than stamped from one template. The route map draws as the reader scrolls on every screen: pinned in the right column on wide screens, a compact strip in the sticky header below 1024px. Structure comes from thin rules, never from cards, panels or shadows. The two photographs are plain evidence: square-ish corners, a hairline ring, no lift.

The world refuses the charity-site default (warm photos as decoration, hearts, a donate button) and the dark data-journalism opposite. Numbers are small and real, shown plainly as bags and bars. The few drawings beside the prose are authored diagrams of facts the paper already states, never pictures of things it does not.

Motion is functional and closed: the hero's three-beat rise (title, then lines at 250ms, 550ms and a slower 1600ms third line at 1100ms), the route line drawing with the story, hours bars growing by width together on one shared view timeline (so the 2h : 6h+ : 2h ratio is true on every frame), bags dropping into the row in staggered groups, and the header progress bar (from lg) on the root scroll timeline. The animations live inside `prefers-reduced-motion: no-preference`, the scroll-linked ones also need `animation-timeline` support, and content is visible by default. The route line and the progress bar follow scroll position at every motion setting; under reduced motion they jump to position with no tween, because their transitions are `motion-safe` only.

**Key Characteristics:**
- One accent, teal, reserved for the journey and the slow part.
- Station dots (ringed circles) belong to process diagrams only: the route map, the flow diagram and the tagged-route illustrations.
- Thin cool rules instead of containers; nothing on the page casts a shadow.
- Heavy, tightly tracked display type over a relaxed 1.7 line-height body.
- Chapter rhythm varies with the story: open, steady, slow, tight, back matter.
- Motion is functional and scroll-linked, exponential ease-out, and content is fully visible without it.

## Colors

A cool, nearly colorless paper-and-ink palette with one deep teal that means "the donation's path".

### Primary
- **Route Teal** (`line`): the drawn route line and its reached station dots, Sort in the flow diagram, the line, stops and Sort name in the tagged-route illustrations, the Sorting bar in the hours chart, the hero's third line ("The slow part comes afterwards."), the header progress bar (from lg), the flow diagram's connector lines, and the changed-questions column head and its numbers. That last use is intentional: the changed questions are where the story turns, so they carry the line's color. Functional uses: the focus ring and text selection.

### Neutral
- **Cool Paper** (`ground`): the page background, the header, the Sections menu panel, the hollow fill of unreached and ordinary station dots.
- **Graphite Ink** (`ink`): headings, the hero, the opening story and call to action, usable bags, the non-slow hours bars, "Question N" labels, strong phrases, reference links, change-row titles, illustration fills, labels, tags and arrows. Body prose sits at ink 90%; the question text in a Question label at ink 80%.
- **Slate Muted** (`muted`): captions, the byline, nav links at rest, the starting-questions column, unusable (dashed) bags and the dashed outlines that mean "not usable" in the illustrations (the borrowed garage, the missing part), the map's detail labels and unreached station names, list numbers, the footer.
- **Mist Rule** (`rule`): hairline dividers, the header bottom border (at 70%), the photo ring, the Sections menu borders, link underlines at rest, the dotted unreached track under the route line, unreached station rings, the tick under each route tag, the scrollbar thumb.

### Named Rules
**The One Line Rule.** Teal marks the journey, the slow part, the changed questions and where the reader is. If a teal element is not on the route, about Sort, the changed questions or progress, it should be ink.

**The Slow Part Rule.** Whatever represents sorting gets the emphasis: filled and larger dot, teal, extra space. Nothing else on a diagram is filled teal.

## Typography

**Display Font:** Schibsted Grotesk (with ui-sans-serif, system-ui), self-hosted variable woff2, weights 100 to 900
**Body Font:** Schibsted Grotesk, same file

**Character:** One grotesk carries everything. Weight and tracking do the work: bold and tight at display sizes, regular and open in the reading column.

### Hierarchy
- **Display** (700, clamp 2.75rem to 6rem, 0.95, -0.04em): the hero title only, balanced.
- **Headline** (700, -0.035em, balanced): chapter titles. Every graded chapter (open, steady, slow and tight) uses 2.25rem mobile to 3.75rem from md; pace changes only spacing. Back matter (References) is 1.5rem.
- **Lede** (500, clamp 1.5rem to 2rem, 1.25, -0.02em): the three hero lines.
- **Call** (500, 1.5rem mobile to 2.25rem from md, 1.375, -0.015em): the call to action after its first paragraph, with "Check for stains, holes, and missing parts." set in 700. After the hero it is the largest text on the page.
- **Emphasis** (1.25rem mobile to 1.5rem from md, full ink): lead sentences. At 500: the bag-count finding, the planet paragraph that closes Question 3, the lead of Every side, and the call to action's first paragraph (1.625 line-height). At 400 with a 1.625 line-height: the opening Forester story.
- **Title** (600, 1.25rem, tight tracking): change-row titles. Smaller sub-heads (labeled-block labels, column heads) are 600 at body size.
- **Body** (400, 1.0625rem mobile to 1.125rem from md, 1.7): all prose, inside a 40rem column (about 70ch). Paragraphs 20px apart. Paragraphs, list items and captions use `text-wrap: pretty`.
- **Question label** (body size, 1.0625rem mobile to 1.125rem from md, balanced): `h3` elements; "Question N" in 600 ink tabular figures, then the question in ink at 80% and 400. Below sm "Question N" sits on its own line.
- **Label** (400, 0.875rem): figure captions, header nav, the Sections menu button, the "Donations thrown out" heading (600 ink), footer. Prose keeps numbers with their units ("11.3 million", "2 hours") on one line. Strip station names are 0.75rem 600.
- **Illustration label** (600, 17px in a 400-wide viewBox, 21px below sm): tag numbers (an ordinal suffix sits at 0.7em) and the "Volunteers" note inside the SVG illustrations; the viewBox scales with a 26rem cap. Stop names and the storage labels are HTML, not SVG text, at 0.875rem 600, so they never shrink with the drawing. Each drawing's key above it ("Who benefits most", "Where each change helps", "Donations thrown out") is HTML in 600 ink at 0.875rem.

Column heads in The questions are the paper's own sentences, not invented labels. Numbered lists set their numbers as 600 tabular-number spans in a 1.5rem column, never as list markers. From md the two question heads share one grid row, so both lists start on the same line. Questions are numbered 1 to 5 across the page: the starting list counts 1 to 3, the changed list continues at 4 and 5, and the Question labels in the findings use the same numbers. References render as APA: titles in italics, URLs as ink links with a rule underline (4px offset) that turns ink on hover; References sit at 1rem with a hanging indent; URLs break only after a slash (`<wbr>`), never inside the domain.

### Named Rules
**The Weight Not Size Rule.** Hierarchy steps through weight (400, 500, 600, 700) and tracking before adding new sizes. Numbers use tabular figures.

## Layout

A centered 72rem (`max-w-6xl`) frame with 24px gutters, 40px from md (768px). From lg (1024px) it splits into a reading column (up to 40rem) and a route-map column, 64px apart; the vertical route map sits sticky 96px from the top at up to 40rem tall. Below lg the page is one column and the route map moves into the sticky header as a horizontal strip, so the line is visible on every screen.

The hero is top-aligned, not vertically centered: 64px above the title (112px from md), 40px to the lede, 40px to the byline, and the first chapter follows within the first scroll.

Chapters set their own pace (top space, title size, space from title to body, space between blocks):
- **Open** (The problem): 64px / 96px from md, 40px to body, 48px blocks.
- **Steady** (The questions, Finish line): 112px / 160px, 40px, 48px blocks.
- **Slow** (What I found): 144px / 224px, 96px / 144px below, 48px to body, 64px / 96px blocks. The findings get the most air because they are the slow part.
- **Tight** (Every side, What I'd change): 80px / 112px, the same title size, 32px to body, 40px blocks.
- **Back** (References): 128px / 192px of margin, then a 1px rule, 40px, a 1.5rem title, 1rem text, 32px blocks.

From md, labeled blocks and the change rows share one two-column label grid with a 11.5rem label column and a 32px gap, so their labels align down the page; the questions sit in two columns. The call to action opens with a rule and a stacked "Call to action" label (600 ink, 24px above the text) and is set off by 32px (64px from md) of extra space; its large type keeps the full column instead of the label grid.

What I found holds three Question groups, each a question label over its evidence: Question 1 has the bag row, the bag-count finding and Figure 2; Question 2 has the interview and the research paragraph; Question 3 has the hours chart, its prose and the planet paragraph. The critical-thinking research paragraph ("Giving back is important...") sits in the Critical thinking block of Finish line. Illustrations sit directly under the paper sentence they draw: the benefit route under the Every side lead, the changes route after the change rows, the storage drawing inside Limits, the halved bars after the Wu study, the checklist 40px under the call to action.

The sticky header's title row is 56px tall. Its title link is invisible while the hero is the active section and appears (opacity, `motion-safe` transition) once the reader moves on. From lg the row holds the full section nav. Below lg it holds a Sections menu, and a second row (56px, 72px from md) carries the route strip, aligned with the title. On short screens (480px tall or less, below lg, such as a phone held sideways) the title link hides and the strip moves into the title row between the edge and the menu, capped at 22.5rem, so the header is one 56px row; titles there take an 80px scroll margin. Below lg there is no separate progress bar: the strip is the progress bar. The title link truncates and the menu button never wraps, so the row stays one line down to 320px. Below 380px the title link is hidden and the menu keeps its right edge (`ml-auto`), so its right-aligned panel never leaves the screen; `pnpm check:menu` opens the menu at 320 to 400px and fails if any link is clipped. Section links point at each chapter's title, which carries a scroll margin (128px, 144px from md) so it lands just under the header. `pnpm check:scroll` fails if the header passes 25% of the screen at 1440x900, 390x844 or 844x390, if the progress bar shows below lg, or if Families is reached at Critical thinking or still unreached with the call to action's last paragraph centered. The route's scroll keys are read at min(60% of the viewport, 480px) from the top. The active section is the last chapter whose title has passed min(35% of the viewport, 320px), so the header only switches to a chapter once its title is near the top (the call to action stays under Finish line until References' title arrives). The footer sits outside `main`, under the reading column: a ruled row with the title linking back to the top, and the byline.

## Elevation & Depth

Flat, with no shadows anywhere, the illustrations included. Depth comes from tone (ground vs ink) and hairline rules. The sticky header is solid ground with a rule; nothing is translucent. The photo's 1px rule ring is a flat outline, not lift.

### Named Rules
**The Paper Rule.** Text, photos and diagrams sit on the ground, never in raised boxes. If something needs grouping, give it a rule above it and a label beside it.

## Shapes

Round where it is a mark, square where it is structure. Station dots, bars and the skip link are fully round (pill), and so is the Sections menu button. Photos are 3:4 evidence with a slight 4px radius and a 1px rule ring. The Sections menu panel is the one bordered surface: 1px rule, 8px radius, ground fill, no shadow; its items take 6px corners on hover. Rules are 1px straight lines with square ends. The focus ring is a 3px teal outline, 3px offset, following each element's own radius (pills stay pills).

## Components

### Progress Header
Quiet wayfinding that stays out of the story.
- **Shape:** full-width sticky bar, solid ground, 1px rule bottom border. A 56px title row; below lg a second row (56px, 72px from md) carries the route strip (see Route Map), except on short screens, where the strip shares the title row.
- **Content:** the title as a home link (600, tight); from lg an ordered list of the seven chapter links in label type, muted at rest, ink on hover, and ink with a 2px teal underline for the current one (`aria-current="location"`); weight never changes, so the row does not shift.
- **Title link:** hidden (`invisible`, opacity 0) while the hero is active, then shown; the fade is `motion-safe`.
- **Progress bar:** from lg only, a 2px teal bar along the header's bottom edge, scaled from the left by `scaleX(active / (sections - 1))`, so it reads 0 at the top and 1 at References. With scroll-driven animation support (and motion allowed) it tracks the root scroll instead; otherwise it steps per section with a 500ms transform transition that is `motion-safe` only.

### Sections Menu
The header nav below 1024px, built on native `details`/`summary`.
- **Button:** a 1px rule pill in label type, ink text, 44px tall with 16px side padding, never wrapping, showing "Sections" at the top and the current chapter's name after (its accessible name keeps "Sections:" in front); a small chevron flips when open. The border turns ink on hover.
- **Panel:** 240px wide, right-aligned under the button, ground fill, 1px rule border, 8px radius, 8px padding, no shadow. Links are muted, 10px by 12px, with a 40% rule fill and ink text on hover; the current one is ink and 600. Choosing a link closes the menu, and so do Escape (focus returns to the button) and a pointer press outside it.

### Route Map (signature)
The donation's journey, drawn by scroll. One component in two orientations, sharing the five stops (Stores, Pickup, Sort, Storage, Families), the four-turn coil just past Sort, and the same scroll keys, so both draw in step with the reading.
- **Track:** the full route in rule, dotted, so the unreached path is visible.
- **Line:** the same path in teal, round caps and joins, revealed with stroke-dashoffset. Stores draws on load over 1400ms ease-out; after that, scroll updates ease over 150ms. Both transitions are `motion-safe`.
- **Timing:** scroll keys pin lengths to anchors. The line reaches Pickup by The questions, Sort by What I found, finishes the coil at the hours chart, reaches Storage at Every side and Families when the call to action's last paragraph ("Finally, just take a moment...") reaches the key line, so the line completes while the call is on screen.
- **Stations:** circles on the line, Sort larger. Unreached: ground fill, rule ring. Reached: filled teal, with a 500ms color transition (motion-safe only). Names are 600, ink when reached and muted before.
- **Vertical (lg and up):** a 240 by 640 viewBox pinned in the right column. Track 3px dotted `1 10`, line 5px, coil amplitude 30, stop radius 9 (13 for Sort) with a 5px stroke. SVG labels beside each dot: name at 17px, and for the three timed stops (Pickup, Sort, Storage) a detail line at 14px muted; all five labels share one x (48 units right of the line) so they form one column that clears the coil.
- **Horizontal (below lg):** a 360 by 28 viewBox in a 28px band, with the names as HTML text (0.75rem, 600) in a 20px band underneath, all inside the header's second row, aligned with the title, up to 22.5rem wide (30rem from md). Below 380px only Sort and the current stop show names. Track 2px dotted `1 6`, line 3px, coil amplitude 9, stop radius 4.5 (6.5 for Sort) with a 3px stroke. The first name is start-aligned, the last end-aligned, the rest centered on their dot.
- **Reduced motion:** the line still follows scroll position and stations still fill as reached, in both orientations; only the tween is dropped, so the line jumps to its length.

### Flow Diagram
The same journey inline, as an ordered list labeled "How GOTH works": a column on phones, a row from sm. Every dot sits centered in a uniform 24px slot, and teal connector lines join each dot to the next (vertical below sm, horizontal from sm): 3px, and 5px for the segment out of Sort. Ordinary steps get a 16px hollow dot (4px teal ring on ground) and an 18px 500 ink label. Sort gets a 24px filled teal dot and a 600 teal label, plus a screen-reader-only "(the slow part)".

### Labeled Block
A 1px rule, then a 600 ink `h3` (no bullet or ring) beside the prose in the shared 11.5rem label column from md, stacked below md. Labels name what the block is: Limits, Coordinator's advice, My rating, Conclusion, Critical thinking. The "Call to action" label uses the same rule and `h3` but always stacks above its text. A Question label can sit directly above one (Question 4 above Limits).

### Hours Chart
A definition list of three rows: muted label in a 7.5rem column, then a 16px pill bar scaled to the longest value (80% max) and a 600 tabular value. Plain hours are ink; "at least" hours are teal with the last 15% masked to a fade, so "6h+" reads as open-ended. Bars and values are hidden from screen readers, which hear "about 2 hours" and "more than 6 hours" instead.

### Bag Row
Thirteen bag icons in one 13-column row (max 44rem, 6px gaps, 12px from md). Each bag is a tied trash bag: a round body with a knot and two ears. Usable bags are solid ink; the rest are muted, unfilled, dashed outlines (dash 5/3 below sm, 3/4 from sm, so the dashes stay legible at small sizes). Exposed to assistive tech as one image with the count as its label.

### Photo Figure
Evidence, not decoration: a 3:4 image up to 32rem wide, 4px radius, a 1px rule ring, no shadow, lazy-loaded, with its caption 12px below in muted label type. The caption is also the alt text. Figure 2 (the donations photo) doubles as the share image: `index.html` carries `og:title`, `og:description`, `og:url`, `og:image` and `twitter:card` (`summary_large_image`).

### Change List
Numbered rows between rules (top, bottom and between), introduced by the Question 5 label and the Coordinator's advice block, with the changes route after the last row, so the route sums up rows the reader has already met. Each row: an `h3` holding its number in a 32px ink-ring tag (2px ring, `aria-hidden`, the list already numbers it), the same tag style the changes route uses so tag and row match and a 1.25rem 600 ink title in the shared 11.5rem label column, reason prose beside it from md.

### Illustrations
Authored SVG drawings of facts already in the paper, each placed beside the sentence it draws and hidden from screen readers (`aria-hidden`), since that sentence already says it. Labels use only the paper's words or short UI labels. No shadows, no photos, no numbers or scales the paper does not give. Each sits up to 26rem wide on a 400-unit viewBox. Illustrations never use the teal route line: the live route map is the only teal line on the page, and illustrations keep teal for the Sort stop alone.
- **Tagged route (base):** a key label above, then a straight 2px ink line through five evenly spaced stops (Stores 30, Pickup 115, Sort 200, Storage 285, Families 370); hollow ink-ringed stops (radius 6, 2px, ground fill), Sort filled teal and larger (radius 9). Stop names sit below as HTML (0.875rem 600 ink, Sort teal), first start-aligned and last end-aligned, the rest centered; below sm Pickup and Storage drop to a second row so no names collide. Number tags are ink-ring circles (radius 13, 2px ring, ground fill) with a 600 tabular number and always point at a numbered row; rank tags are the same ring stretched into a pill (8 units wider each side) holding an ordinal ("1st", the suffix at 0.7em), so a round numbered ring never means rank. Every tag sits on a 1.5px rule tick that ends at its stop (two tags on one stop angle their ticks to meet at it); an optional ink note sits beside a tag.
- **Benefit route** (Every side lead, key "Who benefits most"): rank tags 1st at Families, 2nd at Sort with the note "Volunteers", 3rd at Stores, in the coordinator's order.
- **Changes route** (What I'd change, after the change rows and before My rating, key "Where each change helps"): tags 1 and 4 meeting at Pickup, 3 at Sort, 2 at Families, matching the four change rows.
- **Storage full** (inside Limits): three solid ink gabled storage outlines and an ink arrow to a solid muted outline with no fill (solid, because the garage was used; dashes stay reserved for "not usable"). Labels are an HTML row under the drawing in columns matched to the shapes: "Last two times" (ink), "This time" (ink), "another person's garage" (muted).
- **Thrown out, halved** (after the Wu study): a "Donations thrown out" key, then Hours Chart rows in ink: Before at the full 80% bar, After at half with the word "half". No numbers, because the paper gives none.
- **Check before you give** (under the call to action): three 56px icons with 1.25rem 600 ink labels from the call to action, so they echo the call instead of trailing it; one column below sm, a row from sm. The labels stay lowercase on purpose: they quote "stains, holes, and missing parts" from the paper. Stains: a shirt outline with an ink blob. Holes: a solid ink shirt with a torn ground-colored opening. Missing parts: three ink squares and one dashed muted square.

### Skip Link
Hidden until focused, then a fixed ink pill top-left with white text. It jumps to the top of the story (`#start`), so the thesis lines are not skipped.

## Do's and Don'ts

### Do:
- **Do** keep teal to the route, its reached stations, Sort, the changed questions, progress, focus and selection.
- **Do** keep the route line on screen at every width: pinned vertical map from 1024px, header strip below it.
- **Do** use station dots only inside process diagrams (the route map, the flow diagram and the tagged routes): hollow ring for ordinary, filled and larger for the slow one.
- **Do** separate content with 1px rules and a side label rather than boxes.
- **Do** keep prose in the 40rem column (capped at every width) at a 1.7 line-height, with display headings bold and tracked tight (-0.035em to -0.04em).
- **Do** pace chapters by their role in the story (open, steady, slow, tight, back) instead of repeating one spacing for all.
- **Do** show photos as evidence: 4px radius, 1px rule ring, a caption, no shadow.
- **Do** drive motion from scroll (view and scroll timelines, dashoffset), ease out exponentially (`cubic-bezier(0.16, 1, 0.3, 1)`), and only inside `prefers-reduced-motion: no-preference` with `animation-timeline` support. Transitions are `motion-safe`. Content is visible by default.
- **Do** align labels on the shared 11.5rem column: labeled blocks and change rows use the same grid.
- **Do** show figures as counts and proportional bars in ink, with tabular numbers.
- **Do** draw new visuals only from facts already in the paper, label them in the paper's words, and hide them from screen readers beside the sentence they illustrate.

### Don't:
- **Don't** add hearts, a donate button or warm decorative photography; the photos are evidence with captions.
- **Don't** switch to a dark data-journalism look; the ground stays cool light paper.
- **Don't** put prose or diagrams in cards, tinted panels or bordered boxes.
- **Don't** add a second accent color or a second typeface.
- **Don't** give anything a shadow, the Sections menu panel included.
- **Don't** use station rings as bullets, chips or decoration outside a process diagram.
- **Don't** add invented photos, numbers or scale comparisons; an illustration with no source sentence in the paper does not ship.
- **Don't** add decorative reveals (fade-and-blur rises on headings, clip-path photo openings); motion must show the journey, a quantity or progress.
- **Don't** make any content depend on motion to appear; with reduced motion nothing animates or tweens, and the route line and progress bar still track scroll position.
