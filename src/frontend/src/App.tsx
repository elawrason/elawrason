import { Layout } from "@/components/Layout";
import { PageFrame } from "@/components/PageFrame";
import GalleryPage from "@/pages/GalleryPage";
import ProjectDetailPage from "@/pages/ProjectDetailPage";
import {
  Link,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

function NotFound() {
  return (
    <PageFrame className="flex min-h-[50vh] flex-col items-start justify-center gap-4">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        404
      </p>
      <h1 className="font-display text-3xl font-light tracking-tight text-balance md:text-5xl">
        This page is not on the drawing set.
      </h1>
      <Link
        to="/"
        data-ocid="not_found.home_link"
        className="font-mono text-xs uppercase tracking-[0.2em] text-primary transition-smooth hover:text-primary/70"
      >
        Back to all projects →
      </Link>
    </PageFrame>
  );
}

const rootRoute = createRootRoute({
  component: Layout,
  notFoundComponent: NotFound,
});

const galleryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: GalleryPage,
});

const projectDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/projects/$slug",
  component: ProjectDetailPage,
});

const routeTree = rootRoute.addChildren([galleryRoute, projectDetailRoute]);

const router = createRouter({
  routeTree,
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
