import type { Backend, Project } from "@/backend";

/**
 * Typed data access over the generated backend actor.
 * The actor is the production data layer; these wrappers keep the
 * component tree free of binding details.
 */

/** All curated projects, in curated order (jiu jitsu gym first). */
export async function fetchProjects(actor: Backend): Promise<Project[]> {
  return actor.listProjects();
}

/** One project by slug, or null when the slug is unknown. */
export async function fetchProject(
  actor: Backend,
  slug: string,
): Promise<Project | null> {
  return actor.getProject(slug);
}
