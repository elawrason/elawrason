import type { Project } from "@/backend";
import { projectScale } from "@/lib/projectScale";
import { Link } from "@tanstack/react-router";

/**
 * The gallery's left-hand circle index: one circle per project in the curated
 * order, each sized by its project scale and all centred on a shared vertical
 * axis. Every circle is a real link into its project's detail page; the
 * accessible name carries the title.
 *
 * State is scroll-driven, never hover-driven: every circle is the muted beige
 * `--circle-idle` by default, and the circle whose project panel is currently
 * in view carries `data-active="true"` and turns vermilion. The active slug is
 * owned by GalleryPage's scroll observer and passed down here.
 */
export function ProjectCircles({
  projects,
  activeSlug,
}: {
  projects: Project[];
  activeSlug: string | null;
}) {
  return (
    <nav
      aria-label="Projects by scale"
      data-ocid="gallery.circles"
      className="circle-rail"
    >
      {projects.map((project) => {
        const isActive = project.slug === activeSlug;
        return (
          <Link
            key={project.id}
            to="/projects/$slug"
            params={{ slug: project.slug }}
            data-ocid={`gallery.circle-${project.slug}`}
            data-size={projectScale(project.slug)}
            data-active={isActive ? "true" : "false"}
            aria-label={`View project: ${project.title}`}
            aria-current={isActive ? "true" : undefined}
            className="circle-link"
          >
            <span aria-hidden="true" className="circle-dot" />
          </Link>
        );
      })}
    </nav>
  );
}
