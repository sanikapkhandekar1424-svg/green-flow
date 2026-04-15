import { Link } from "@tanstack/react-router";
import { AlertTriangle, MapPin, Sprout } from "lucide-react";
import { cn } from "../lib/utils";
import type { Alert, Garden, Zone } from "../types";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader } from "./ui/card";

interface GardenCardProps {
  garden: Garden;
  zones: Zone[];
  alerts: Alert[];
  index: number;
}

export function GardenCard({ garden, zones, alerts, index }: GardenCardProps) {
  const wateringCount = zones.filter((z) => z.isWatering).length;
  const warningCount = zones.filter(
    (z) => z.status === "warning" || z.status === "error",
  ).length;
  const unreadAlerts = alerts.filter(
    (a) => a.gardenId === garden.id && !a.read,
  ).length;
  const avgMoisture =
    zones.length > 0
      ? Math.round(zones.reduce((s, z) => s + z.soilMoisture, 0) / zones.length)
      : 0;

  const nextZone = zones
    .filter((z) => z.nextScheduled !== null)
    .sort((a, b) => {
      const an = a.nextScheduled ?? 0n;
      const bn = b.nextScheduled ?? 0n;
      return an < bn ? -1 : an > bn ? 1 : 0;
    })
    .at(0);

  function formatNextTime(ns: bigint): string {
    const ms = Number(ns / 1_000_000n);
    const diff = ms - Date.now();
    if (diff < 0) return "overdue";
    if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m`;
    if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h`;
    return `${Math.floor(diff / 86_400_000)}d`;
  }

  return (
    <Card
      className={cn(
        "shadow-subtle border hover:shadow-md transition-smooth group",
        wateringCount > 0 && "border-primary/25 bg-primary/[0.02]",
        warningCount > 0 && wateringCount === 0 && "border-accent/25",
      )}
      data-ocid={`garden.card.${index}`}
    >
      <CardHeader className="pb-2 pt-4 px-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                <Sprout className="h-3.5 w-3.5 text-primary" />
              </div>
              <h3 className="font-semibold text-sm truncate group-hover:text-primary transition-colors">
                {garden.name}
              </h3>
            </div>
            <div className="flex items-center gap-1 mt-1.5 ml-9">
              <MapPin className="h-3 w-3 text-muted-foreground shrink-0" />
              <p className="text-[11px] text-muted-foreground truncate">
                {garden.location}
              </p>
            </div>
          </div>
          {unreadAlerts > 0 && (
            <Badge
              variant="destructive"
              className="shrink-0 h-5 min-w-5 px-1.5 text-[10px]"
              data-ocid={`garden.alert_badge.${index}`}
            >
              <AlertTriangle className="h-2.5 w-2.5 mr-0.5" />
              {unreadAlerts}
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="px-4 pb-4 space-y-3">
        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-1.5">
          <div className="bg-muted/50 rounded-md px-2 py-2 text-center">
            <p className="text-base font-bold font-display">{zones.length}</p>
            <p className="text-[10px] text-muted-foreground">Zones</p>
          </div>
          <div className="bg-muted/50 rounded-md px-2 py-2 text-center">
            <p
              className={cn(
                "text-base font-bold font-display",
                wateringCount > 0 ? "text-primary" : "",
              )}
            >
              {wateringCount}
            </p>
            <p className="text-[10px] text-muted-foreground">Active</p>
          </div>
          <div className="bg-muted/50 rounded-md px-2 py-2 text-center">
            <p className="text-base font-bold font-display">{avgMoisture}%</p>
            <p className="text-[10px] text-muted-foreground">Avg H₂O</p>
          </div>
        </div>

        {/* Next watering */}
        {nextZone?.nextScheduled && (
          <div className="flex items-center justify-between text-xs bg-secondary/20 rounded-md px-2.5 py-1.5">
            <span className="text-muted-foreground">Next: {nextZone.name}</span>
            <span className="font-semibold text-primary">
              {formatNextTime(nextZone.nextScheduled)}
            </span>
          </div>
        )}

        {/* Warning badges */}
        {warningCount > 0 && (
          <div className="flex items-center gap-1.5 text-xs text-accent-foreground">
            <AlertTriangle className="h-3 w-3 text-accent shrink-0" />
            <span>
              {warningCount} zone{warningCount > 1 ? "s" : ""} need attention
            </span>
          </div>
        )}

        {/* View link */}
        <Link
          to="/gardens"
          className="block text-center text-[11px] font-medium text-primary/70 hover:text-primary transition-colors pt-0.5"
          data-ocid={`garden.view_link.${index}`}
        >
          View garden →
        </Link>
      </CardContent>
    </Card>
  );
}
