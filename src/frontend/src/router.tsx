import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Skeleton } from "./components/ui/skeleton";

// ── Root ───────────────────────────────────────────────────────────────────────

const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

// ── Lazy page imports ─────────────────────────────────────────────────────────

const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const GardensPage = lazy(() => import("./pages/GardensPage"));
const SchedulesPage = lazy(() => import("./pages/SchedulesPage"));
const UsagePage = lazy(() => import("./pages/UsagePage"));
const AlertsPage = lazy(() => import("./pages/AlertsPage"));

function PageLoader() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-4 w-48" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => (
          <Skeleton key={k} className="h-40 rounded-lg" />
        ))}
      </div>
    </div>
  );
}

function withSuspense(Component: React.ComponentType) {
  return function Wrapped() {
    return (
      <Suspense fallback={<PageLoader />}>
        <Component />
      </Suspense>
    );
  };
}

// ── Routes ────────────────────────────────────────────────────────────────────

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: withSuspense(DashboardPage),
});

const gardensRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gardens",
  component: withSuspense(GardensPage),
});

const schedulesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/schedules",
  component: withSuspense(SchedulesPage),
});

const usageRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/usage",
  component: withSuspense(UsagePage),
});

const alertsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/alerts",
  component: withSuspense(AlertsPage),
});

// ── Router ────────────────────────────────────────────────────────────────────

const routeTree = rootRoute.addChildren([
  dashboardRoute,
  gardensRoute,
  schedulesRoute,
  usageRoute,
  alertsRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
