# Design Brief

## Direction

Emily Lawrason — a clean, minimal architecture portfolio read as a light printed monograph: warm off-white paper, near-black ink, one vivid vermilion accent, a quiet vertical "bead" index of circles, and full-width images that develop as you scroll.

## Tone

Restrained editorial minimalism executed with conviction: one geometric sans, hairline rules, generous whitespace, no ornament beyond a single accent and a column of scale-coded circles.

## Differentiation

The gallery's left circle index is now a scroll indicator: eight muted-beige beads where only the project currently in view turns vermilion — the page's state is legible at a glance, without a pointer.

## Color Palette

| Token        | OKLCH          | Role                                                       |
| ------------ | -------------- | ---------------------------------------------------------- |
| background   | 0.972 0.006 85 | Warm off-white paper page field                            |
| foreground   | 0.22 0.012 60  | Soft near-black ink (lightened, not pure black)            |
| card         | 0.988 0.004 85 | Barely-raised paper panels                                 |
| primary      | 0.63 0.216 32  | Vermilion-orange accent ≈ #FF4A1C: active circle, links    |
| circle-idle  | 0.80 0.045 70  | Muted darker beige — default circle state on paper         |
| circle-active| 0.63 0.216 32  | Active (in-view) circle = vermilion                        |
| muted        | 0.955 0.006 85 | Placeholder fields, secondary bands                        |
| border       | 0.9 0.008 80   | Hairline rules and dividers                                |
| tag-bg       | 0.955 0.006 85 | Ear-tag back-control face                                  |
| tag-border   | 0.88 0.009 80  | Ear-tag hairline                                           |

## Typography

- Single family: General Sans everywhere — display, body and mono all resolve to it. Weights 300–500 only.
- Name + project titles: `text-base md:text-lg leading-relaxed font-normal`; name adds `font-medium` + vermilion glow, not size.
- Project body copy: `.project-body` — `1.0625rem` (17px) mobile / `1.25rem` (20px) `md:` (was text-xl 20px / text-2xl 24px); `line-height 1.7`; `max-width 34rem`; `text-left`, block centred on the page.
- Meta line: `.meta-line` — `0.875rem` (14px), `text-muted-foreground`; separator dots at 55% opacity; category in `foreground`.
- Labels/eyebrows/captions: `text-[11px] uppercase tracking-[0.2em] text-muted-foreground`.

## Elevation & Depth

Near-flat and quiet: hairline `border-border` rules, paper banding and whitespace carry hierarchy; the sticky header uses `bg-background/85 backdrop-blur`; no drop shadows on panels.

## Structural Zones

| Zone        | Background                     | Border   | Notes                                                          |
| ----------- | ------------------------------ | -------- | -------------------------------------------------------------- |
| Header      | bg-background/85 backdrop-blur | border-b | Sticky top-0 z-40; "Projects" link only                        |
| Name line   | bg-background paper            | —        | Body-size "Emily Lawrason — Selected work · 2019—2026"         |
| Circle rail | bg-background paper            | —        | Left column, 8 circles on one axis; sticky beside flow         |
| Flow        | bg-background paper            | —        | Vertical stack of panels, hairline separators, `gap-24 md:gap-40` |
| Detail page | bg-background paper            | —        | Ear-tag top-left; full-width photo flow; no footer             |

## Spacing & Rhythm

Airy: name line `pt-10 md:pt-14 pb-10 md:pb-14`; desktop grid `md:grid-cols-[8rem_1fr] gap-8 md:gap-16`; circle gap `1.75rem`; flow panels `py-16 md:py-28`; photo-flow gap `2rem` mobile / `3.5rem` `md:`; content `max-w-5xl`.

## Component Patterns

- **Gallery summary (bottom-left):** each panel's summary block sits at the panel's bottom, its left edge aligned to the circle rail's left edge (same `8rem` grid column). Order: title → short description → one `.meta-line` row. Category is no longer in a left rail; it sits adjacent to the meta line as the final segment.
- **Meta line:** `location · completed · date · type`, e.g. `New York, NY · Completed · 2024 · Interiors` and `Toronto, ON · Completed · 2027 · Pavilion`. Rendered as `<span>` segments joined by `<span class="meta-sep">·</span>`, `gap 0.5rem`, category segment `.meta-category`.
- **Circle index:** 8 links (`.circle-rail`), shared vertical axis, sizes sm `1.75rem` / md `2.75rem` / lg `4rem` / xl `4.75rem`; gap `1.75rem`. Idle colour `--circle-idle` (0.80 0.045 70); active `data-active="true"` → vermilion + 3px paper / 5px accent-45 halo. Transition `0.4s cubic-bezier(0.4,0,0.2,1)` on colour, box-shadow, transform. No hover activation; `focus-visible` keeps a `2px --ring` outline. Active label shows the title beside the circle.
- **Photo flow (detail):** `.photo-flow` one photo per row, full page-frame width, `aspect-ratio 3/2`, `gap 2rem md:3.5rem`, revealed on scroll (`whileInView`, y 24→0, opacity 0→1). Caption `.photo-flow-caption` under each panel, left-aligned, 11px uppercase.
- **Ear-tag back control:** `.ear-tag` tucked into the top-left page corner — small tag face `bg tag-bg`, 1px `tag-border`, `radius 0 var(--radius) var(--radius) 0`, folded triangle notch on the right edge (`::before`, clip-path), 11px uppercase `tracking-[0.2em]` label "All projects". Hover: ink label, darker border, `translateY(-1px)`, soft shadow. Appears top and bottom of the detail page.
- **Placeholder images:** soft blueprint grid (`.placeholder-grid`), hairline border, tiny label bottom-left ending `— placeholder`.

## Motion

- **Scroll flow:** image parallax (±4–6%) + gentle title/meta reveal (opacity 0→1, y 16→0).
- **Circle state:** colour + halo cross-fade over `0.4s` as panels enter view; label fade `0.3s`. No looping animation.
- **Reduced motion:** `prefers-reduced-motion` zeroes parallax/reveal transforms and circle/tag transitions; layout and links stay functional.

## Constraints

- Placeholder slots only — no real photos; keep explicit labels ending in `— placeholder`.
- Single accent colour (vermilion); no green, no gradients, no glow, no heavy borders; no underlines anywhere.
- No footer; single font family; no display-size headline on the gallery.
- Preserve curated order, all eight projects, and `/projects/$slug` detail pages; circles stay clickable.

## Signature Detail

The scroll-driven circle index — eight muted-beige beads where the in-view project alone turns vermilion — a quiet data-graphic that doubles as the gallery's navigation.

## Content Plan (curated order — unchanged)

| # | Project | Circle size |
| - | ------- | ----------- |
| 01 | Telfar Showroom | lg |
| 02 | NYC Co-op Renovation | sm |
| 03 | Glasshouse | md |
| 04 | The Truce | md |
| 05 | Bronx Bank Health Centre | xl |
| 06 | Staten Island Waterfront Spa | lg |
| 07 | Climate Core | md |
| 08 | Lara's Shelves | sm |

## Copy (exact strings to render)

- Name line: **Emily Lawrason** (body size, medium weight, vermilion glow) followed by "— Selected work · 2019—2026".
- Header nav: "Projects" only.
- Panel summary: title, short description, then e.g. "New York, NY · Completed · 2024 · Interiors" / "Toronto, ON · Completed · 2027 · Pavilion".
- Circle link: aria-label "View project: <title>"; active label shows the project title.
- Back control label: "All projects" (aria-label "Back to all projects").
- States: loading "Loading projects…"; empty "No projects yet"; error "Couldn't load projects".
- Detail: "The project", "Photos", "Drawings", "Photo 1 — placeholder", "Drawing 1 — placeholder".
