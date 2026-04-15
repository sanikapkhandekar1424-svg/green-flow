import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { AlertTriangle, Droplets, RefreshCw, Sprout, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { GardenCard } from "../components/GardenCard";
import { Layout } from "../components/Layout";
import { WeatherWidget } from "../components/WeatherWidget";
import { ZoneCard } from "../components/ZoneCard";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Skeleton } from "../components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  useListAlerts,
  useListGardens,
  useListZones,
  useMarkAllAlertsRead,
} from "../hooks/useBackend";
import type { Garden, Zone } from "../types";

function GardenSkeletonCard() {
  return (
    <Card className="shadow-subtle">
      <div className="p-4 space-y-3">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <div className="grid grid-cols-3 gap-1.5">
          <Skeleton className="h-12 rounded-md" />
          <Skeleton className="h-12 rounded-md" />
          <Skeleton className="h-12 rounded-md" />
        </div>
      </div>
    </Card>
  );
}

export default function DashboardPage() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [selectedGardenId, setSelectedGardenId] = useState<string | null>(null);
  const [alertDismissed, setAlertDismissed] = useState(false);

  const { data: gardens, isLoading: gardensLoading } = useListGardens();
  const { data: zones, isLoading: zonesLoading } = useListZones();
  const { data: alerts } = useListAlerts();
  const markAllRead = useMarkAllAlertsRead();

  const activeGardenId = selectedGardenId ?? gardens?.[0]?.id ?? null;
  const activeGarden =
    gardens?.find((g: Garden) => g.id === activeGardenId) ?? null;
  const activeZones =
    zones?.filter((z: Zone) => z.gardenId === activeGardenId) ?? [];
  const unreadAlerts = alerts?.filter((a) => !a.read) ?? [];
  const wateringZones = activeZones.filter((z: Zone) => z.isWatering);

  const isLoading = gardensLoading || zonesLoading;

  const handleRefresh = () => {
    void qc.invalidateQueries({ queryKey: ["gardens"] });
    void qc.invalidateQueries({ queryKey: ["zones"] });
    void qc.invalidateQueries({ queryKey: ["alerts"] });
    void qc.invalidateQueries({ queryKey: ["weather"] });
  };

  return (
    <Layout>
      <div
        className="p-4 md:p-6 space-y-5 max-w-7xl mx-auto"
        data-ocid="dashboard.page"
      >
        {/* Page header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-2xl md:text-3xl">
              Garden Dashboard
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Smart irrigation overview for your urban gardens
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 shrink-0 h-8 text-xs"
            onClick={handleRefresh}
            data-ocid="dashboard.refresh_button"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </Button>
        </div>

        {/* Alert banner */}
        {unreadAlerts.length > 0 && !alertDismissed && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            data-ocid="dashboard.alert_banner"
            className="flex items-center justify-between gap-3 rounded-lg border border-accent/30 bg-accent/10 px-4 py-3"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <AlertTriangle className="h-4 w-4 text-accent shrink-0" />
              <p className="text-sm font-medium text-accent-foreground truncate">
                <span className="font-bold">
                  {unreadAlerts.length} unread alert
                  {unreadAlerts.length > 1 ? "s" : ""}
                </span>
                {" — "}
                {unreadAlerts[0].title}
                {unreadAlerts.length > 1 &&
                  ` and ${unreadAlerts.length - 1} more`}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs text-accent-foreground/80 hover:text-accent-foreground px-2"
                onClick={() => markAllRead.mutate()}
                data-ocid="dashboard.mark_all_read_button"
              >
                Mark all read
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-accent-foreground/60 hover:text-accent-foreground"
                onClick={() => setAlertDismissed(true)}
                aria-label="Dismiss alert banner"
                data-ocid="dashboard.dismiss_alert_button"
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            </div>
          </motion.div>
        )}

        {/* Empty state */}
        {!isLoading && (!gardens || gardens.length === 0) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            data-ocid="dashboard.empty_state"
            className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16 text-center"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 mb-4">
              <Sprout className="h-8 w-8 text-primary" />
            </div>
            <h2 className="font-display font-bold text-xl mb-2">
              No gardens yet
            </h2>
            <p className="text-sm text-muted-foreground max-w-xs mb-6">
              Add your first garden to start monitoring soil moisture and
              scheduling automated watering.
            </p>
            <Button
              className="gap-2"
              data-ocid="dashboard.add_garden_button"
              onClick={() => void navigate({ to: "/gardens" })}
            >
              <Droplets className="h-4 w-4" />
              Add your first garden
            </Button>
          </motion.div>
        )}

        {/* Main two-column layout */}
        {(isLoading || (gardens && gardens.length > 0)) && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
            {/* Left / main column */}
            <div className="xl:col-span-2 space-y-5">
              {/* Garden overview cards */}
              <section>
                <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                  My Gardens
                </h2>
                {isLoading ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <GardenSkeletonCard />
                    <GardenSkeletonCard />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {gardens!.map((garden: Garden, idx: number) => (
                      <GardenCard
                        key={garden.id}
                        garden={garden}
                        zones={
                          zones?.filter(
                            (z: Zone) => z.gardenId === garden.id,
                          ) ?? []
                        }
                        alerts={alerts ?? []}
                        index={idx + 1}
                      />
                    ))}
                  </div>
                )}
              </section>

              {/* Zone status section */}
              <section>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                    Zone Status
                  </h2>
                  {gardens && gardens.length > 1 && (
                    <Tabs
                      value={activeGardenId ?? ""}
                      onValueChange={(v) => setSelectedGardenId(v)}
                    >
                      <TabsList
                        className="h-7 text-xs"
                        data-ocid="dashboard.garden_filter.tab"
                      >
                        {gardens.map((g: Garden) => (
                          <TabsTrigger
                            key={g.id}
                            value={g.id}
                            className="text-xs px-2.5 h-5"
                            data-ocid={`dashboard.garden_tab.${g.id}`}
                          >
                            {g.name}
                          </TabsTrigger>
                        ))}
                      </TabsList>
                    </Tabs>
                  )}
                </div>

                {wateringZones.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2 mb-3 rounded-md border border-primary/25 bg-primary/[0.08] px-3 py-2"
                    data-ocid="dashboard.watering_status"
                  >
                    <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    <p className="text-xs text-primary font-medium">
                      Watering active —{" "}
                      {wateringZones.map((z: Zone) => z.name).join(", ")}
                    </p>
                  </motion.div>
                )}

                {isLoading ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[1, 2, 3, 4].map((i) => (
                      <Card key={i} className="shadow-subtle">
                        <div className="p-4 space-y-3">
                          <div className="flex justify-between">
                            <Skeleton className="h-5 w-1/2" />
                            <Skeleton className="h-16 w-16 rounded-full" />
                          </div>
                          <Skeleton className="h-8 w-full" />
                          <Skeleton className="h-8 w-full" />
                        </div>
                      </Card>
                    ))}
                  </div>
                ) : activeZones.length === 0 ? (
                  <Card
                    className="shadow-subtle border-dashed"
                    data-ocid="zone.empty_state"
                  >
                    <CardContent className="py-10 text-center">
                      <Droplets className="h-8 w-8 text-muted-foreground/40 mx-auto mb-3" />
                      <p className="text-sm text-muted-foreground">
                        No zones configured for this garden yet.
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    data-ocid="dashboard.zones_list"
                  >
                    {activeZones.map((zone: Zone, idx: number) => (
                      <motion.div
                        key={zone.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.06 }}
                      >
                        <ZoneCard zone={zone} index={idx + 1} />
                      </motion.div>
                    ))}
                  </div>
                )}
              </section>
            </div>

            {/* Right sidebar column */}
            <div className="space-y-5">
              {activeGardenId && (
                <section>
                  <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                    Weather
                  </h2>
                  <WeatherWidget gardenId={activeGardenId} />
                </section>
              )}

              {activeGarden && (
                <section>
                  <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                    Quick Stats
                  </h2>
                  <Card className="shadow-subtle">
                    <CardContent className="p-4 space-y-2">
                      {[
                        {
                          label: "Total zones",
                          value: `${activeZones.length}`,
                          highlight: false,
                        },
                        {
                          label: "Currently watering",
                          value: `${wateringZones.length}`,
                          highlight: wateringZones.length > 0,
                        },
                        {
                          label: "Avg soil moisture",
                          value:
                            activeZones.length > 0
                              ? `${Math.round(
                                  activeZones.reduce(
                                    (s: number, z: Zone) => s + z.soilMoisture,
                                    0,
                                  ) / activeZones.length,
                                )}%`
                              : "—",
                          highlight: false,
                        },
                        {
                          label: "Needs attention",
                          value: `${activeZones.filter((z: Zone) => z.status === "warning" || z.status === "error").length}`,
                          highlight: activeZones.some(
                            (z: Zone) =>
                              z.status === "warning" || z.status === "error",
                          ),
                        },
                      ].map(({ label, value, highlight }) => (
                        <div
                          key={label}
                          className="flex items-center justify-between py-1.5 border-b border-border/50 last:border-0"
                        >
                          <span className="text-xs text-muted-foreground">
                            {label}
                          </span>
                          <span
                            className={`text-sm font-semibold ${highlight ? "text-primary" : ""}`}
                          >
                            {value}
                          </span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </section>
              )}

              {alerts && alerts.length > 0 && (
                <section>
                  <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                    Recent Alerts
                  </h2>
                  <Card className="shadow-subtle">
                    <CardContent className="p-3 space-y-2">
                      {alerts.slice(0, 3).map((alert, alertIdx) => (
                        <div
                          key={alert.id}
                          className={`rounded-md px-3 py-2 border text-xs ${
                            alert.severity === "critical"
                              ? "bg-destructive/[0.08] border-destructive/20"
                              : alert.severity === "warning"
                                ? "bg-accent/10 border-accent/20"
                                : "bg-muted/60 border-border"
                          }`}
                          data-ocid={`alert.item.${alertIdx + 1}`}
                        >
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <AlertTriangle
                              className={`h-3 w-3 shrink-0 ${
                                alert.severity === "critical"
                                  ? "text-destructive"
                                  : alert.severity === "warning"
                                    ? "text-accent"
                                    : "text-muted-foreground"
                              }`}
                            />
                            <span className="font-semibold truncate">
                              {alert.title}
                            </span>
                            {!alert.read && (
                              <Badge
                                variant="secondary"
                                className="text-[8px] px-1 py-0 h-3.5 ml-auto shrink-0"
                              >
                                New
                              </Badge>
                            )}
                          </div>
                          <p className="text-muted-foreground line-clamp-2 pl-4">
                            {alert.message}
                          </p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </section>
              )}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
