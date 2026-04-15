import { Edit2, Loader2, Play, Square, Timer, Trash2, Zap } from "lucide-react";
import { useStartWatering, useStopWatering } from "../hooks/useBackend";
import { cn } from "../lib/utils";
import type { Zone } from "../types";
import { MoistureRing } from "./MoistureRing";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

interface ZoneCardProps {
  zone: Zone;
  index: number;
  /** Optional garden management actions (shown instead of water button when provided) */
  onEdit?: () => void;
  onDelete?: () => void;
  gardenIndex?: number;
}

const STATUS_CONFIG = {
  watering: {
    label: "Watering",
    class: "bg-primary/10 text-primary border-primary/20",
    dot: "bg-primary animate-pulse",
  },
  active: {
    label: "Active",
    class: "bg-secondary/30 text-secondary-foreground border-secondary/40",
    dot: "bg-primary",
  },
  idle: {
    label: "Idle",
    class: "bg-muted text-muted-foreground border-border",
    dot: "bg-muted-foreground",
  },
  warning: {
    label: "Warning",
    class: "bg-accent/15 text-accent-foreground border-accent/30",
    dot: "bg-accent animate-pulse",
  },
  error: {
    label: "Error",
    class: "bg-destructive/10 text-destructive border-destructive/20",
    dot: "bg-destructive animate-pulse",
  },
} as const;

const ZONE_TYPE_LABELS = {
  container: "Container",
  bed: "Garden Bed",
  raised_bed: "Raised Bed",
  lawn: "Lawn",
  greenhouse: "Greenhouse",
} as const;

function formatRelativeTime(ns: bigint): string {
  const ms = Number(ns / 1_000_000n);
  const now = Date.now();
  const diff = now - ms;
  if (diff < 60_000) return "just now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`;
  return `${Math.floor(diff / 86_400_000)}d ago`;
}

function formatUpcomingTime(ns: bigint): string {
  const ms = Number(ns / 1_000_000n);
  const now = Date.now();
  const diff = ms - now;
  if (diff < 0) return "overdue";
  if (diff < 3_600_000) return `in ${Math.floor(diff / 60_000)}m`;
  if (diff < 86_400_000) return `in ${Math.floor(diff / 3_600_000)}h`;
  return `in ${Math.floor(diff / 86_400_000)}d`;
}

export function ZoneCard({
  zone,
  index,
  onEdit,
  onDelete,
  gardenIndex,
}: ZoneCardProps) {
  const startWatering = useStartWatering();
  const stopWatering = useStopWatering();
  const status = STATUS_CONFIG[zone.status] ?? STATUS_CONFIG.idle;
  const isBusy = startWatering.isPending || stopWatering.isPending;

  const handleToggleWatering = () => {
    if (zone.isWatering) {
      stopWatering.mutate(zone.id);
    } else {
      startWatering.mutate(zone.id);
    }
  };

  return (
    <Card
      className={cn(
        "shadow-subtle border transition-smooth hover:shadow-md",
        zone.isWatering && "border-primary/30 bg-primary/5",
        zone.status === "warning" && !zone.isWatering && "border-accent/30",
      )}
      data-ocid={`zone.item.${index}`}
    >
      <CardContent className="p-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-0.5">
              <h3 className="font-semibold text-sm truncate">{zone.name}</h3>
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[10px] font-medium shrink-0",
                  status.class,
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", status.dot)} />
                {status.label}
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              {ZONE_TYPE_LABELS[zone.zoneType] ?? zone.zoneType}
            </p>
          </div>

          <MoistureRing value={zone.soilMoisture} size={64} strokeWidth={6} />
        </div>

        {/* Timing row */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="bg-muted/50 rounded-md px-2 py-1.5">
            <p className="text-[10px] text-muted-foreground mb-0.5">
              Last watered
            </p>
            <p className="text-xs font-medium truncate">
              {zone.lastWatered
                ? formatRelativeTime(zone.lastWatered)
                : "Never"}
            </p>
          </div>
          <div className="bg-muted/50 rounded-md px-2 py-1.5">
            <p className="text-[10px] text-muted-foreground mb-0.5">
              Next scheduled
            </p>
            <p className="text-xs font-medium truncate">
              {zone.nextScheduled
                ? formatUpcomingTime(zone.nextScheduled)
                : "—"}
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <Timer className="h-3 w-3" />
            <span>{zone.durationMinutes}min run</span>
          </div>
          <div className="flex items-center gap-1">
            <Zap className="h-3 w-3" />
            <span>{zone.totalLiters}L total</span>
          </div>
          {zone.soilMoisture < zone.moistureThreshold && (
            <Badge
              variant="destructive"
              className="text-[9px] px-1 py-0 h-4 font-medium"
            >
              Below threshold
            </Badge>
          )}
        </div>

        {/* Action area — manage mode shows edit/delete, dashboard mode shows water button */}
        {onEdit || onDelete ? (
          <div className="flex items-center justify-end gap-1 pt-2 border-t border-border">
            {onEdit && (
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground hover:text-foreground"
                onClick={onEdit}
                data-ocid={`gardens.edit_zone_button.${gardenIndex ?? 0}.${index}`}
                aria-label={`Edit zone ${zone.name}`}
              >
                <Edit2 className="h-3.5 w-3.5" />
              </Button>
            )}
            {onDelete && (
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground hover:text-destructive"
                onClick={onDelete}
                data-ocid={`gardens.delete_zone_button.${gardenIndex ?? 0}.${index}`}
                aria-label={`Delete zone ${zone.name}`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
        ) : (
          <Button
            className={cn(
              "w-full h-8 text-xs font-semibold gap-1.5 transition-smooth",
              zone.isWatering
                ? "bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                : "bg-primary hover:bg-primary/90 text-primary-foreground",
            )}
            onClick={handleToggleWatering}
            disabled={isBusy}
            aria-label={
              zone.isWatering
                ? `Stop watering ${zone.name}`
                : `Water ${zone.name} now`
            }
            data-ocid={
              zone.isWatering
                ? `zone.stop_button.${index}`
                : `zone.water_now_button.${index}`
            }
          >
            {isBusy ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : zone.isWatering ? (
              <>
                <Square className="h-3 w-3 fill-current" />
                Stop Watering
              </>
            ) : (
              <>
                <Play className="h-3 w-3 fill-current" />
                Water Now
              </>
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
