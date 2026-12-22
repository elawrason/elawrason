import { cn } from "@/lib/utils";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";

/**
 * Slim sticky header: the "Projects" nav link only. The site wordmark is not
 * rendered here — the gallery carries the name at body size in its own line.
 */
function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-end gap-4 px-5 py-4 md:px-8">
        <nav aria-label="Primary" className="flex items-center gap-6">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            data-ocid="nav.projects_link"
          >
            {({ isActive }) => (
              <span
                className={cn(
                  "font-mono text-[11px] uppercase tracking-[0.2em] transition-smooth",
                  isActive
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                Projects
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}

/**
 * Shared editorial shell: slim sticky header and routed content. No footer.
 * The gallery route ("/") renders no header at all — the sticky name band is
 * its header — while every other route keeps the slim Projects header.
 */
export function Layout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isGallery = pathname === "/";

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      {!isGallery && <SiteHeader />}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
