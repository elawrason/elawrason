import { Eyebrow } from "@/components/Eyebrow";
import { PageFrame } from "@/components/PageFrame";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectCircles } from "@/components/ProjectCircles";
import { useProjects } from "@/hooks/useQueries";
import { useEffect, useRef, useState } from "react";

const OWNER_NAME = "Emily Lawrason";

const SKELETON_IDS = Array.from(
  { length: 3 },
  (_, i) => `gallery-skeleton-${i}`,
);

function GallerySkeleton() {
  return (
    <div data-ocid="gallery.loading_state" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading projects</span>
      <div className="space-y-16 md:space-y-28">
        {SKELETON_IDS.map((id) => (
          <div
            key={id}
            className="grid gap-6 border-t border-border pt-10 md:grid-cols-[12rem_1fr] md:gap-16 md:pt-14"
          >
            <div className="h-4 w-24 animate-pulse rounded-sm bg-muted" />
            <div className="space-y-6">
              <div className="aspect-[16/10] w-full animate-pulse rounded-sm bg-muted" />
              <div className="h-8 w-2/3 animate-pulse rounded-sm bg-muted" />
              <div className="h-4 w-full animate-pulse rounded-sm bg-muted" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GalleryEmpty() {
  return (
    <div
      data-ocid="gallery.empty_state"
      className="flex flex-col items-start gap-3 border-t border-border pt-10"
    >
      <Eyebrow>Nothing on the boards yet</Eyebrow>
      <p className="max-w-prose text-balance text-base font-normal leading-relaxed md:text-lg">
        The drawing set is being assembled.
      </p>
      <p className="max-w-prose text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
        Selected work will appear here as projects are published. Please check
        back soon.
      </p>
    </div>
  );
}

/**
 * Curated public gallery. Renders every project in the exact order the backend
 * returns them — never re-sorted, filtered or shuffled client-side — as one
 * continuous scrolling flow of project sheets beside a left-hand circle index.
 * The page opens with a body-size name line, no headline and no wordmark header.
 *
 * The circle index is scroll-driven: a scroll observer tracks which project
 * panel is currently in view and marks that project's circle active, so the
 * rail reads as a quiet progress indicator without any pointer interaction.
 */
export default function GalleryPage() {
  const { data: projects, isLoading, isError } = useProjects();
  const flowRef = useRef<HTMLDivElement>(null);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const projectCount = projects?.length ?? 0;

  useEffect(() => {
    if (projectCount === 0) return;
    const flow = flowRef.current;
    if (!flow) return;

    const panels = Array.from(
      flow.querySelectorAll<HTMLElement>("[data-project-slug]"),
    );
    if (panels.length === 0) return;

    // The panel whose centre is nearest the viewport centre is "in view".
    const pickActive = () => {
      const viewportCentre = window.innerHeight / 2;
      let bestSlug: string | null = null;
      let bestDistance = Number.POSITIVE_INFINITY;
      for (const panel of panels) {
        const rect = panel.getBoundingClientRect();
        const centre = rect.top + rect.height / 2;
        const distance = Math.abs(centre - viewportCentre);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestSlug = panel.dataset.projectSlug ?? null;
        }
      }
      setActiveSlug(bestSlug);
    };

    pickActive();
    window.addEventListener("scroll", pickActive, { passive: true });
    window.addEventListener("resize", pickActive);
    return () => {
      window.removeEventListener("scroll", pickActive);
      window.removeEventListener("resize", pickActive);
    };
  }, [projectCount]);

  return (
    <PageFrame>
      {/* Sticky name band — the gallery's header. A small "selected work" line
          sits above the owner's name; the whole block stays pinned to the top of
          the viewport for the entire scroll. No headline, no underline. */}
      <div className="gallery-name-band -mx-5 px-5 pb-8 pt-10 md:-mx-8 md:px-8 md:pb-10 md:pt-14">
        <p className="text-sm font-normal leading-relaxed text-muted-foreground md:text-base">
          selected work 2019-2026
        </p>
        <p
          data-ocid="gallery.name_line"
          className="mt-1 text-base font-normal leading-relaxed text-foreground md:text-lg"
        >
          <span className="name-underline">{OWNER_NAME}</span>
        </p>
      </div>

      {isLoading ? (
        <GallerySkeleton />
      ) : isError ? (
        <div
          data-ocid="gallery.error_state"
          className="border-t border-border pt-10"
        >
          <p className="text-base font-normal leading-relaxed md:text-lg">
            The projects could not be loaded.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Please refresh the page to try again.
          </p>
        </div>
      ) : !projects || projects.length === 0 ? (
        <GalleryEmpty />
      ) : (
        <div className="grid gap-10 md:grid-cols-[8rem_1fr] md:gap-16">
          {/* Circle index — horizontal strip under md, sticky column on desktop.
              Sticks just below the sticky name band, not the removed header. */}
          <div className="md:sticky md:top-[calc(var(--gallery-name-band-h)+1.5rem)] md:self-start">
            <ProjectCircles projects={projects} activeSlug={activeSlug} />
          </div>

          <div
            ref={flowRef}
            data-ocid="gallery.flow"
            className="flex flex-col gap-16 md:gap-40"
          >
            {projects.map((project, index) => (
              <div key={project.id} data-project-slug={project.slug}>
                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </div>
        </div>
      )}
    </PageFrame>
  );
}
