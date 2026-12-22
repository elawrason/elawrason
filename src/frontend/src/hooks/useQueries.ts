import { createActor } from "@/backend";
import { fetchProject, fetchProjects } from "@/lib/projects";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

const PROJECTS_STALE_TIME = 5 * 60 * 1000;

/** All curated projects, in curated order. */
export function useProjects() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      if (!actor) return [];
      return fetchProjects(actor);
    },
    enabled: !!actor && !isFetching,
    staleTime: PROJECTS_STALE_TIME,
  });
}

/** One project by slug; `data` is null when the slug is unknown. */
export function useProject(slug: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["project", slug],
    queryFn: async () => {
      if (!actor) return null;
      return fetchProject(actor, slug);
    },
    enabled: !!actor && !isFetching && slug.length > 0,
    staleTime: PROJECTS_STALE_TIME,
  });
}
