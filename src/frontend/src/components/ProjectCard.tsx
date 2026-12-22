import type { Project } from "@/backend";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Link } from "@tanstack/react-router";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";

/**
 * Derive the gallery meta line from the project's existing backend fields.
 *
 * Format: `location · completed · date · type`. The `completed` and `date`
 * segments are parsed from `yearOrStatus` so no backend change is needed:
 *   "Completed"          -> Completed · 2024 (the practice's latest year)
 *   "Completed 2024"     -> Completed · 2024
 *   "Proposal"           -> Proposal  · 2024
 *   "2027 proposal"      -> Proposal  · 2027
 *   "Academic proposal"  -> Proposal  · 2024
 * The category is always the final segment.
 */
const DEFAULT_YEAR = "2024";

function parseStatus(yearOrStatus: string): {
  status: string;
  year: string;
} {
  const yearMatch = yearOrStatus.match(/\b(19|20)\d{2}\b/);
  const year = yearMatch ? yearMatch[0] : DEFAULT_YEAR;
  const status = /proposal/i.test(yearOrStatus)
    ? "Proposal"
    : /progress/i.test(yearOrStatus)
      ? "In progress"
      : "Completed";
  return { status, year };
}

/**
 * One project sheet in the gallery's scrolling flow. The whole panel is a link
 * into the project's detail page. As the panel travels through the viewport the
 * image drifts (parallax), a paper veil lifts off the frame, and the title/meta
 * block reveals; all of it is disabled when the visitor prefers reduced motion.
 *
 * The summary block sits at the panel's bottom, its left edge aligned with the
 * circle rail's left edge, and the category is the final segment of the meta
 * line rather than a separate left rail.
 */
export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start end", "end start"],
  });

  // Image parallax: drifts from +5% to -5% across the panel's travel (subtle).
  const imageY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);
  // Scroll-linked overlay: the paper veil fades away as the frame enters view.
  const veilOpacity = useTransform(scrollYProgress, [0, 0.4], [0.85, 0]);
  // Title/meta reveal: rises and fades in as the panel enters the viewport.
  const revealY = useTransform(scrollYProgress, [0, 0.35], [16, 0]);
  const revealOpacity = useTransform(scrollYProgress, [0, 0.35], [0, 1]);

  const { status, year } = parseStatus(project.yearOrStatus);

  return (
    <div
      ref={panelRef}
      data-ocid={`gallery.panel.${index + 1}`}
      className="flow-panel border-t border-border pt-10 md:pt-14"
    >
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        data-ocid={`project.card.${index + 1}`}
        aria-label={`View project: ${project.title}`}
        className="group flex flex-col gap-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        {/* Image */}
        <div className="scroll-veil overflow-hidden">
          <motion.div
            style={reduceMotion ? undefined : { y: imageY }}
            className="flow-parallax will-change-transform"
          >
            <PlaceholderImage
              slot={project.cardImage}
              variant="card"
              aspect="wide"
              ocid={`project.card.image.${index + 1}`}
              className="transition-smooth group-hover:scale-[1.02]"
            />
          </motion.div>
          {!reduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ opacity: veilOpacity }}
              className="pointer-events-none absolute inset-0 bg-background"
            />
          )}
        </div>

        {/* Summary — bottom-left, left edge aligned with the circle rail. */}
        <motion.div
          style={
            reduceMotion ? undefined : { y: revealY, opacity: revealOpacity }
          }
          className="flow-reveal flex flex-col gap-3"
        >
          <h3 className="text-balance text-base font-normal leading-relaxed md:text-lg">
            {project.title}
          </h3>
          <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
            {project.shortDescription}
          </p>
          <p className="meta-line mt-1">
            <span>{project.location}</span>
            <span className="meta-sep" aria-hidden="true">
              ·
            </span>
            <span>{status}</span>
            <span className="meta-sep" aria-hidden="true">
              ·
            </span>
            <span>{year}</span>
            <span className="meta-sep" aria-hidden="true">
              ·
            </span>
            <span className="meta-category">{project.category}</span>
          </p>
        </motion.div>
      </Link>
    </div>
  );
}
