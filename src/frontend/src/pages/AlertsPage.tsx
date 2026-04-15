import {
  Bell,
  BellOff,
  CheckCheck,
  CloudRain,
  Droplets,
  Timer,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { AlertCard } from "../components/AlertCard";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { Skeleton } from "../components/ui/skeleton";
import {
  useListAlerts,
  useMarkAlertRead,
  useMarkAllAlertsRead,
} from "../hooks/useBackend";
import { cn } from "../lib/utils";
import type { Alert, AlertSeverity } from "../types";

// ── Filter tabs ───────────────────────────────────────────────────────────────

type FilterTab = "all" | "unread" | "critical" | "warning" | "info";

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "critical", label: "Critical" },
  { id: "warning", label: "Warning" },
  { id: "info", label: "Info" },
];

function filterAlerts(alerts: Alert[], tab: FilterTab): Alert[] {
  switch (tab) {
    case "unread":
      return alerts.filter((a) => !a.read);
    case "critical":
    case "warning":
    case "info":
      return alerts.filter((a) => a.severity === (tab as AlertSeverity));
    default:
      return alerts;
  }
}

// ── Stat card ─────────────────────────────────────────────────────────────────

function StatCard({
  icon: Icon,
  label,
  value,
  colorClass,
  bgClass,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  colorClass: string;
  bgClass: string;
}) {
  return (
    <Card className="border bg-card">
      <CardContent className="p-4 flex items-center gap-3">
        <div
          className={cn(
            "h-10 w-10 rounded-xl flex items-center justify-center shrink-0",
            bgClass,
          )}
        >
          <Icon className={cn("h-5 w-5", colorClass)} />
        </div>
        <div>
          <p className="text-xl font-bold font-display leading-none">{value}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

// ── AlertsPage ────────────────────────────────────────────────────────────────

export default function AlertsPage() {
  const { data: alerts = [], isLoading } = useListAlerts();
  const markRead = useMarkAlertRead();
  const markAllRead = useMarkAllAlertsRead();
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const unreadAlerts = alerts.filter((a) => !a.read);
  const criticalCount = alerts.filter(
    (a) => a.severity === "critical" && !a.read,
  ).length;
  const warningCount = alerts.filter(
    (a) => a.severity === "warning" && !a.read,
  ).length;
  const rainSkipCount = alerts.filter(
    (a) =>
      a.title.toLowerCase().includes("rain") ||
      a.message.toLowerCase().includes("rain"),
  ).length;
  const overdueCount = alerts.filter(
    (a) =>
      a.title.toLowerCase().includes("overdue") ||
      a.title.toLowerCase().includes("not watered") ||
      a.message.toLowerCase().includes("days"),
  ).length;

  const filtered = filterAlerts(alerts, activeTab);
  const filteredUnread = filtered.filter((a) => !a.read);
  const filteredRead = filtered.filter((a) => a.read);

  function handleMarkRead(id: string) {
    markRead.mutate(id, {
      onSuccess: () => toast.success("Alert marked as read."),
      onError: () => toast.error("Failed to mark alert."),
    });
  }

  function handleMarkAllRead() {
    markAllRead.mutate(undefined, {
      onSuccess: () => toast.success("All alerts marked as read."),
      onError: () => toast.error("Failed to mark all alerts."),
    });
  }

  return (
    <div
      className="p-4 md:p-6 lg:p-8 max-w-4xl mx-auto"
      data-ocid="alerts.page"
    >
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-center justify-between gap-4 flex-wrap mb-6"
      >
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">
            Alerts
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Monitor garden health and irrigation issues across all your zones.
          </p>
        </div>
        {unreadAlerts.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            className="gap-2 shrink-0"
            onClick={handleMarkAllRead}
            disabled={markAllRead.isPending}
            data-ocid="alerts.mark_all_read_button"
          >
            <CheckCheck className="h-4 w-4" />
            Mark all read
            <Badge variant="secondary" className="text-[10px] ml-0.5 px-1.5">
              {unreadAlerts.length}
            </Badge>
          </Button>
        )}
      </motion.div>

      {/* Stats row */}
      {!isLoading && alerts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6"
          data-ocid="alerts.stats_section"
        >
          <StatCard
            icon={Droplets}
            label="Low moisture"
            value={criticalCount + warningCount}
            colorClass="text-destructive"
            bgClass="bg-destructive/10"
          />
          <StatCard
            icon={CloudRain}
            label="Rain skips"
            value={rainSkipCount}
            colorClass="text-primary"
            bgClass="bg-primary/10"
          />
          <StatCard
            icon={Timer}
            label="Overdue"
            value={overdueCount}
            colorClass="text-chart-3"
            bgClass="bg-chart-3/10"
          />
          <StatCard
            icon={Bell}
            label="Total unread"
            value={unreadAlerts.length}
            colorClass="text-accent-foreground"
            bgClass="bg-accent/15"
          />
        </motion.div>
      )}

      {/* Filter tabs */}
      {!isLoading && alerts.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, delay: 0.1 }}
          className="flex items-center gap-1.5 mb-5 overflow-x-auto pb-1"
          data-ocid="alerts.filter_tabs"
        >
          {FILTER_TABS.map((tab) => {
            const count =
              tab.id === "unread"
                ? unreadAlerts.length
                : tab.id === "critical"
                  ? alerts.filter((a) => a.severity === "critical").length
                  : tab.id === "warning"
                    ? alerts.filter((a) => a.severity === "warning").length
                    : tab.id === "info"
                      ? alerts.filter((a) => a.severity === "info").length
                      : alerts.length;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => e.key === "Enter" && setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150 shrink-0",
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground",
                )}
                data-ocid={`alerts.${tab.id}_tab`}
              >
                {tab.label}
                {count > 0 && (
                  <span
                    className={cn(
                      "text-[9px] font-bold px-1 py-0.5 rounded-sm min-w-4 text-center leading-none",
                      activeTab === tab.id
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-foreground/10 text-foreground/60",
                    )}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </motion.div>
      )}

      {/* Content */}
      {isLoading ? (
        <div className="space-y-3" data-ocid="alerts.loading_state">
          {["a", "b", "c", "d"].map((k) => (
            <Skeleton key={k} className="h-[88px] rounded-xl" />
          ))}
        </div>
      ) : alerts.length === 0 ? (
        <Card
          className="py-20 text-center bg-muted/30 border-dashed"
          data-ocid="alerts.empty_state"
        >
          <CardContent>
            <div className="flex flex-col items-center gap-4">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                <BellOff className="h-8 w-8 text-primary/50" />
              </div>
              <div>
                <p className="font-semibold text-lg font-display">All clear!</p>
                <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
                  No alerts right now. Your gardens are healthy and all zones
                  are operating normally.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : filtered.length === 0 ? (
        <Card
          className="py-14 text-center bg-muted/20 border-dashed"
          data-ocid="alerts.filtered_empty_state"
        >
          <CardContent>
            <p className="text-sm text-muted-foreground">
              No{" "}
              <span className="font-medium text-foreground">
                {activeTab === "unread" ? "unread" : activeTab}
              </span>{" "}
              alerts found.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6" data-ocid="alerts.list_section">
          {/* Unread section */}
          {filteredUnread.length > 0 && (
            <section data-ocid="alerts.unread_section">
              <div className="flex items-center gap-2 mb-3">
                <h2 className="font-semibold text-sm text-foreground">
                  Unread
                </h2>
                <Badge
                  variant="destructive"
                  className="text-[10px] h-5 min-w-5 px-1.5 leading-none"
                >
                  {filteredUnread.length}
                </Badge>
              </div>
              <div className="space-y-2" data-ocid="alerts.unread_list">
                {filteredUnread.map((alert: Alert, i: number) => (
                  <AlertCard
                    key={alert.id}
                    alert={alert}
                    index={i + 1}
                    onMarkRead={handleMarkRead}
                    isPending={markRead.isPending}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Divider between sections */}
          {filteredUnread.length > 0 && filteredRead.length > 0 && (
            <Separator className="my-2" />
          )}

          {/* Read section */}
          {filteredRead.length > 0 && (
            <section data-ocid="alerts.read_section">
              <h2 className="font-semibold text-sm text-muted-foreground mb-3">
                Earlier
              </h2>
              <div className="space-y-2" data-ocid="alerts.read_list">
                {filteredRead.map((alert: Alert, i: number) => (
                  <AlertCard
                    key={alert.id}
                    alert={alert}
                    index={i + 1}
                    onMarkRead={handleMarkRead}
                    isPending={markRead.isPending}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
