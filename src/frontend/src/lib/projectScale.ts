/**
 * Relative project scale for the gallery's circle index.
 *
 * Each project's circle diameter encodes its scale. The mapping is keyed by the
 * project's stable slug so it is deterministic and needs no backend change.
 * Sizes resolve to the design's --circle-sm/md/lg/xl diameters via the
 * `data-size` attribute on each circle link.
 */
export type ProjectScale = "sm" | "md" | "lg" | "xl";

const SCALE_BY_SLUG: Record<string, ProjectScale> = {
  "telfar-showroom": "lg",
  "nyc-coop-renovation": "md",
  glasshouse: "md",
  "the-truce": "md",
  "bronx-bank-health-centre": "xl",
  "staten-island-spa": "lg",
  "climate-core": "md",
  "laras-shelves": "sm",
};

const DEFAULT_SCALE: ProjectScale = "md";

/** Circle size for a project slug; unknown slugs fall back to medium. */
export function projectScale(slug: string): ProjectScale {
  return SCALE_BY_SLUG[slug] ?? DEFAULT_SCALE;
}
