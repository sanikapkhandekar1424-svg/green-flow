import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  BarChart3,
  CalendarDays,
  Droplets,
  LayoutDashboard,
  Sprout,
  X,
} from "lucide-react";
import { useListAlerts } from "../hooks/useBackend";
import { cn } from "../lib/utils";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  {
    to: "/",
    icon: LayoutDashboard,
    label: "Dashboard",
    ocid: "nav.dashboard_link",
  },
  { to: "/gardens", icon: Sprout, label: "Gardens", ocid: "nav.gardens_link" },
  {
    to: "/schedules",
    icon: CalendarDays,
    label: "Schedules",
    ocid: "nav.schedules_link",
  },
  { to: "/usage", icon: BarChart3, label: "Usage", ocid: "nav.usage_link" },
  {
    to: "/alerts",
    icon: AlertTriangle,
    label: "Alerts",
    ocid: "nav.alerts_link",
  },
] as const;

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { data: alerts } = useListAlerts();
  const unreadCount = alerts?.filter((a) => !a.read).length ?? 0;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-foreground/20 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
          role="button"
          tabIndex={-1}
          aria-label="Close sidebar overlay"
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 flex h-full w-64 flex-col bg-sidebar border-r border-sidebar-border transition-transform duration-300 ease-in-out",
          "lg:relative lg:translate-x-0 lg:z-auto",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between px-5 border-b border-sidebar-border">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Droplets
                className="h-4.5 w-4.5 text-primary-foreground"
                strokeWidth={2.5}
              />
            </div>
            <span className="font-display font-bold text-lg text-sidebar-foreground tracking-tight">
              Green Flow
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden h-8 w-8 text-sidebar-foreground/60 hover:text-sidebar-foreground"
            onClick={onClose}
            aria-label="Close sidebar"
            data-ocid="nav.close_button"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          <p className="px-3 pb-2 text-xs font-semibold text-sidebar-foreground/40 uppercase tracking-widest">
            Main
          </p>
          {navItems.map(({ to, icon: Icon, label, ocid }) => (
            <Link
              key={to}
              to={to}
              data-ocid={ocid}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70",
                "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors duration-150",
                "[&.active]:bg-sidebar-primary/10 [&.active]:text-sidebar-primary [&.active]:font-semibold",
              )}
              activeOptions={{ exact: to === "/" }}
            >
              <Icon className="h-4.5 w-4.5 shrink-0" />
              <span className="flex-1 min-w-0 truncate">{label}</span>
              {label === "Alerts" && unreadCount > 0 && (
                <Badge
                  variant="destructive"
                  className="h-5 min-w-5 px-1.5 text-[10px] leading-none"
                >
                  {unreadCount}
                </Badge>
              )}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-sidebar-border">
          <p className="text-[10px] text-sidebar-foreground/35 text-center leading-relaxed">
            © {new Date().getFullYear()}{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-sidebar-foreground/60 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </aside>
    </>
  );
}
