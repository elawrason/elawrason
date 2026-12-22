# Project Guidance

## User Preferences

- Contemporary editorial graphic design: strong typographic hierarchy, generous whitespace, restrained neutral palette with one accent colour, grid-based project layouts.
- Cohesive multi-scalar, experimental-yet-technical, wellness-and-activity tone across all pages.
- Real project photos and drawings are not supplied yet: every image is a clearly labelled placeholder slot that can be swapped for a real file later.
- The portfolio is public and open to anyone to browse; owner project management and the enquiry contact form are deferred to a later request.
- The gallery should feel like an interactive flow of project images that lead into their pages, not a grid of sticker-like cards.
- The owner's name 'Blueprint & Brawl' is shown in bold and stays visible through the entire gallery scroll.
- Clean, minimal aesthetic with generous whitespace and restrained visual clutter.
- Light typography in a geometric sans-serif (Acumin / Century Gothic spirit, delivered with a close web-font substitute).
- Bright orangey-red accent (~#FF4A1C) for accents and links; no green accent.
- No footers anywhere on the site.
- Site title is Emily Lawrason; never use the old 'Blueprint & Brawl' name.
- Say 'selected work', never 'portfolio'.
- No underlines anywhere; all text uses the body font family.
- Keep the clean minimal restyle with the orangey-red accent and no footers.
- Pages should feel interactive: scroll-activated overlays and staggered reveals, with drawings revealed one at a time on project pages.
- Keep the clean minimal look: single font family, no underlines, no footer.
- Preserve the curated project order and all eight projects.
- Keep the existing clean minimal look, single font family, no underlines and no footer.
- The circle graphic stays clickable into each project page; only its hover activation is removed.

## Accepted Requirements

[Filled after each deployed build — what the user asked for and the build delivered]

## Verified Commands

- **typecheck**: `pnpm typecheck`
- **fix**: `pnpm fix`
- **build**: `pnpm build`

## Learnings

- Project content lives in the Motoko backend (src/backend/lib/projects.mo curatedOrder + seedProjects); the frontend has no hardcoded project data.
- Applied migrations are frozen read-only: content changes go in a new later migration file under src/backend/migrations/, never an edit to an existing one.
- Tailwind `underline` utilities beat a global `a { text-decoration: none }` rule; remove the utility classes themselves, including active nav states.
- The gallery lives at the root route '/', not '/gallery'; e2e flows must open the home page.
- motion/react whileInView with initial disabled under prefers-reduced-motion keeps content visible without unmounting.
- Gallery is the root route "/" (src/frontend/src/pages/GalleryPage.tsx); there is no /gallery path, so browser flows must start at /.
- The gallery's circle rail is a nav labelled "Projects by scale" with links aria-labelled "View project: <title>" pointing at /projects/<slug>.
- Project scale map in src/frontend/src/lib/projectScale.ts is keyed by backend slug; keys must match curatedOrder slugs exactly (staten-island-spa, not staten-island-waterfront-spa) or the circle silently falls back to medium.
- Name line and project titles both use text-base md:text-lg font-normal leading-relaxed; the name keeps .name-underline (weight 500 + vermilion glow).
- The gallery is the root route '/' (GalleryPage.tsx); there is no /gallery path.
- ProjectCard.tsx renders each gallery panel as one TanStack Link to /projects/$slug wrapping the image and title, so both are click targets; the panel Link's aria-label 'View project: <title>' is asserted by an e2e check and must be kept.
- ProjectCircles.tsx is the independent left circle rail with one Link per project; it is unaffected by panel markup changes.
- Projects are backend data (listProjects/getProject, curated order in src/backend/lib/projects.mo), not static frontend data.
- Site on-screen name is 'Emily Lawrason'; never render 'Blueprint & Brawl' or 'Portfolio'.
- Gallery is route '/' and project detail is '/projects/$slug'; project data is backend-only via listProjects/getProject with curated order in src/backend/lib/projects.mo.
- Circle rail active state is scroll-driven: GalleryPage observes [data-project-slug] panels, picks the one nearest viewport centre and passes activeSlug to ProjectCircles, which sets data-active='true'; idle circles use --circle-idle (darker beige), active uses --circle-active (vermilion); no hover activation remains.
- Gallery project summary sits bottom-left aligned with the circle rail; the meta line reads location · status · date · category, derived in the frontend from yearOrStatus and category.
- Project detail photos use the same one-per-row full-width scroll-revealed flow as drawings (.photo-flow / .photo-flow-panel / .photo-flow-frame); description uses .project-body (17px/20px, max-width 34rem, left-hugging).
- Project detail back control is an ear-tag Link to '/' with visible label 'All projects' and aria-label 'Back to all projects'; the old arrow link is gone.
- Biome useExhaustiveDependencies is lexical: a value used only to re-trigger an effect must be read inside the body, e.g. an early-return guard.
- Gallery is the root route '/' (GalleryPage.tsx); there is no /gallery path.
- The global SiteHeader in Layout.tsx is hidden on the gallery route via a pathname check; detail routes keep it.
- The gallery name band (selected work line + Emily Lawrason) is sticky at top:0 with a solid background; the circle rail offsets by the name band height.
- Circle links carry aria-label 'View project: <title>' and render no visible text; the same label also appears on the project card link, so a role+name count matches twice on the gallery.
- Circle sizes live in src/frontend/src/lib/projectScale.ts keyed by slug (sm 28px, md 44px, lg 64px, xl 76px).
