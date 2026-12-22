import type { ImageSlot } from "@/backend";
import { Eyebrow } from "@/components/Eyebrow";
import { PageFrame } from "@/components/PageFrame";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { useProject } from "@/hooks/useQueries";
import { Link, useParams } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Corner ear-tag back control. A small folded tag tucked into the page corner
 * that returns to the gallery. The visible label is the design's short wording
 * ("All projects"); the accessible name stays "Back to all projects".
 */
function EarTag({ ocid }: { ocid: string }) {
  return (
    <Link
      to="/"
      data-ocid={ocid}
      aria-label="Back to all projects"
      className="ear-tag"
    >
      All projects
    </Link>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-t border-border pt-3">
      <dt className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </dt>
      <dd className="font-display text-lg font-light tracking-tight text-foreground">
        {value}
      </dd>
    </div>
  );
}

/**
 * One photo per full-width scroll section, laid out exactly like the drawings:
 * full page-frame width, generous vertical spacing, revealed as it enters the
 * viewport. All photos stay in the DOM; reduced motion shows them plainly.
 */
function PhotoSection({ slot, index }: { slot: ImageSlot; index: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.figure
      className="photo-flow-panel flex flex-col"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: REVEAL_EASE }}
    >
      <div className="photo-flow-frame">
        <PlaceholderImage
          slot={slot}
          variant="photo"
          aspect={null}
          ocid={`project.photo.${index + 1}`}
          className="h-full w-full"
        />
      </div>
      {slot.caption && (
        <figcaption className="photo-flow-caption">{slot.caption}</figcaption>
      )}
    </motion.figure>
  );
}

/**
 * One drawing per full-width scroll section. Each sheet fades and slides in as
 * it enters the viewport, with a scroll-linked paper veil that lifts off the
 * frame so only the drawing in view reads as prominent. All drawings stay in
 * the DOM; reduced motion shows them plainly.
 */
function DrawingSection({ slot, index }: { slot: ImageSlot; index: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.figure
      className="flex flex-col gap-4"
      initial={reduceMotion ? false : { opacity: 0, y: 40 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: REVEAL_EASE }}
    >
      <div className="scroll-veil overflow-hidden">
        <PlaceholderImage
          slot={slot}
          variant="drawing"
          aspect="wide"
          ocid={`project.drawing.${index + 1}`}
        />
      </div>
      <figcaption className="flex flex-col gap-1">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
          {slot.name}
        </span>
        {slot.caption && (
          <span className="text-sm leading-relaxed text-muted-foreground text-pretty">
            {slot.caption}
          </span>
        )}
      </figcaption>
    </motion.figure>
  );
}

function DetailSkeleton() {
  return (
    <PageFrame>
      <div
        className="animate-pulse space-y-8"
        data-ocid="project.loading_state"
        aria-busy="true"
      >
        <div className="h-3 w-32 rounded-sm bg-muted" />
        <div className="h-12 w-3/4 rounded-sm bg-muted md:h-20" />
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="h-16 rounded-sm bg-muted" />
          <div className="h-16 rounded-sm bg-muted" />
          <div className="h-16 rounded-sm bg-muted" />
        </div>
        <div className="h-[42vh] w-full rounded-sm bg-muted" />
        <div className="space-y-3">
          <div className="h-4 w-full rounded-sm bg-muted" />
          <div className="h-4 w-11/12 rounded-sm bg-muted" />
          <div className="h-4 w-9/12 rounded-sm bg-muted" />
        </div>
      </div>
      <p className="sr-only">Loading project</p>
    </PageFrame>
  );
}

function NotFoundState() {
  return (
    <PageFrame className="flex min-h-[55vh] flex-col items-start justify-center gap-5">
      <EarTag ocid="project.not_found.back_link" />
      <Eyebrow>Project not found</Eyebrow>
      <h1 className="font-display text-3xl font-light tracking-tight text-balance md:text-5xl">
        This project is not on the drawing set.
      </h1>
      <p className="max-w-prose text-base leading-relaxed text-muted-foreground text-pretty">
        The project you are looking for may have been renamed or is no longer
        part of the selected work.
      </p>
    </PageFrame>
  );
}

/** Full project detail view: hero, metadata, description, photos, drawings. */
export default function ProjectDetailPage() {
  const { slug } = useParams({ from: "/projects/$slug" });
  const { data: project, isLoading } = useProject(slug);
  const reduceMotion = useReducedMotion();

  if (isLoading) return <DetailSkeleton />;
  if (!project) return <NotFoundState />;

  const heroSlot: ImageSlot = project.cardImage;

  return (
    <PageFrame>
      <div className="animate-fade-up">
        <EarTag ocid="project.back_link" />

        <header className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <h1 className="font-display text-4xl font-light leading-[1.02] tracking-[-0.02em] text-balance md:text-6xl lg:text-7xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
              {project.shortDescription}
            </p>
          </div>
          <motion.dl
            className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:col-span-4 md:grid-cols-1"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: REVEAL_EASE, delay: 0.1 }}
          >
            <MetaItem label="Location" value={project.location} />
            <MetaItem label="Year / Status" value={project.yearOrStatus} />
            <MetaItem label="Category" value={project.category} />
          </motion.dl>
        </header>

        <motion.div
          className="scroll-veil mt-12 overflow-hidden md:mt-16"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: REVEAL_EASE }}
        >
          <PlaceholderImage
            slot={heroSlot}
            variant="photo"
            aspect="wide"
            ocid="project.hero_image"
          />
        </motion.div>

        <motion.section
          aria-labelledby="project-description-heading"
          className="mt-24 grid gap-8 border-t border-border pt-10 md:mt-32 md:grid-cols-12 md:pt-14"
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: REVEAL_EASE }}
        >
          <div className="md:col-span-3">
            <h2
              id="project-description-heading"
              className="font-mono text-[11px] font-normal uppercase tracking-[0.2em] text-muted-foreground"
            >
              The project
            </h2>
          </div>
          <div className="md:col-span-9 lg:col-span-7">
            <p className="project-body whitespace-pre-line font-display font-light text-foreground text-pretty">
              {project.fullDescription}
            </p>
          </div>
        </motion.section>

        <section
          aria-labelledby="project-photos-heading"
          className="mt-24 md:mt-32"
          data-ocid="project.photos_section"
        >
          <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
            <h2
              id="project-photos-heading"
              className="font-display text-2xl font-light tracking-tight md:text-3xl"
            >
              Photos
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Photos
            </span>
          </div>
          <div className="photo-flow mt-10">
            {project.photos.map((slot, index) => (
              <PhotoSection key={slot.name} slot={slot} index={index} />
            ))}
          </div>
        </section>

        <section
          aria-labelledby="project-drawings-heading"
          className="mt-24 md:mt-32"
          data-ocid="project.drawings_section"
        >
          <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
            <h2
              id="project-drawings-heading"
              className="font-display text-2xl font-light tracking-tight md:text-3xl"
            >
              Drawings
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Sheets
            </span>
          </div>
          <div className="mt-10 flex flex-col gap-20 md:gap-28">
            {project.drawings.map((slot, index) => (
              <DrawingSection key={slot.name} slot={slot} index={index} />
            ))}
          </div>
        </section>

        <div className="mt-24 md:mt-32">
          <EarTag ocid="project.footer_back_link" />
        </div>
      </div>
    </PageFrame>
  );
}
