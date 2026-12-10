---
version: 1
slug: "src-story-page-tsx"
primary_target: "src/story-page.tsx"
related_targets: []
---

Scope: the one-page story scroll for "The Slow Part of Giving". Mode: Read. Audience: the instructor grading eight rubric rows, and classmates or anyone with the link, equally.

## Direction contract

THESIS: One teal line carries every donation down the page, store to family, and coils tight at Sort, the slow part. Refuses the charity-site default (warm photos, hearts, donate button) and the dark data-journalism opposite.

OWN-WORLD: Cool light gray ground #f4f6f8, ink #111418, muted #4b5563, rule #cbd5e1, teal #0f766e used only for the line, its station dots and the few words it lights. Schibsted Grotesk throughout (swapped from Geist at the user's request), tight display tracking, calm 16-18px reading column at 60-72ch. Process-diagram language: one stroke, station dots, labels set beside them, airy margins.

STORY: The reader learns donating takes minutes and sorting takes hours (2h load, 6h+ sort, 2h storage; 13 bags, about 10 usable). The grader finds all eight rubric sections in order. The page ends on the paper's own call to action: check before you give.

FIRST VIEWPORT: Left column, top-aligned: title at display scale, the three hero lines with "The slow part comes afterwards." in teal, byline, then "The problem" and the Forester story starting within the first scroll. Right column from 1024px: the pinned route map with only Stores reached; Pickup, Sort with its coil, Storage and Families waiting in rule gray. Below 1024px the same route runs as a strip in the sticky header, with a Sections menu. No primary action; the way forward is scrolling and the section menu. (Revised after the user-approved critique of 2026-12-10: the line now draws with the story instead of arriving at Sort on load.)

FORM: grounded candidate "The Line", position 2 of my ordered list, chosen by the user from a safer re-roll. seed:8f85248af2074a01. Signature interaction: the line is one SVG path drawn by scroll position (stroke-dashoffset), each section fades in beside its station; the line visibly coils and slows at Sort. Motion grammar: exponential ease-out, content visible by default, prefers-reduced-motion shows the line fully drawn and all content static. From 1024px the route map is pinned in the right column. Stores draws in on load, Pickup during The problem, Sort during The questions, the four-turn coil while the reader scrolls the findings, Storage at Every side, Families at the end of the call to action. Mobile: the same route runs as a compact horizontal strip under the header, five stops with the Sort coil, filling as the reader scrolls.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
