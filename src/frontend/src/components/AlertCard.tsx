import {
  AlertTriangle,
  CheckCircle2,
  CloudRain,
  Droplets,
  Timer,
} from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";
import type { Alert, AlertSeverity } from "../types";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

// ── Derived alert type from title keywords ─────────────────────────────────────

type AlertKind = "low_moisture" | "rain_skip" | "overdue" | "general";

function detectKind(alert: Alert): AlertKind {
  const t = alert.title.toLowerCase();
  const m = alert.message.toLowerCase();
  if (t.includes("moisture") || m.includes("moisture") || m.includes("%"))
    return "low_moisture";
  if (t.includes("rain") || m.includes("rain") || m.includes("skip"))
    return "rain_skip";
  if (t.includes("overdue") || t.includes("not watered") || m.includes("days"))
    return "overdue";
  return "general";
}

// ── Severity → visual config ──────────────────────────────────────────────────

interface SeverityConfig {
  unreadBg: string;
  iconBg: string;
  badgeClass: string;
  badgeLabel: string;
}

const severityConfig: Record<AlertSeverity, SeverityConfig> = {
  critical: {
    unreadBg: "bg-destructive/5 border-destructive/20",
    iconBg: "bg-destructive/10",
    badgeClass:
      "bg-destructive/10 border-destructive/25 text-destructive hover:bg-destructive/15",
    badgeLabel: "Critical",
  },
  warning: {
    unreadBg: "bg-accent/8 border-accent/30",
    iconBg: "bg-accent/15",
    badgeClass:
      "bg-accent/15 border-accent/30 text-accent-foreground hover:bg-accent/20",
    badgeLabel: "Warning",
  },
  info: {
    unreadBg: "bg-primary/5 border-primary/20",
    iconBg: "bg-primary/10",
    badgeClass:
      "bg-primary/10 border-primary/20 text-primary hover:bg-primary/15",
    badgeLabel: "Info",
  },
};

// ── Alert kind → icon ─────────────────────────────────────────────────────────

function AlertIcon({
  kind,
  severity,
}: {
  kind: AlertKind;
  severity: AlertSeverity;
}) {
  const sizeClass = "h-4 w-4";
  const colorClass =
    severity === "critical"
      ? "text-destructive"
      : severity === "warning"
        ? "text-accent-foreground"
        : "text-primary";

  if (kind === "low_moisture")
    return <Droplets className={cn(sizeClass, colorClass)} />;
  if (kind === "rain_skip")
    return <CloudRain className={cn(sizeClass, colorClass)} />;
  if (kind === "overdue")
    return <Timer className={cn(sizeClass, colorClass)} />;
  return <AlertTriangle className={cn(sizeClass, colorClass)} />;
}

// ── Timestamp formatter ───────────────────────────────────────────────────────

function formatTimeAgo(createdAt: bigint): string {
  const ms = Date.now() - Number(createdAt / 1_000_000n);
  const minutes = Math.floor(ms / 60_000);
  if (minutes < 2) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

// ── AlertCard ─────────────────────────────────────────────────────────────────

export interface AlertCardProps {
  alert: Alert;
  index: number;
  onMarkRead: (id: string) => void;
  isPending?: boolean;
}

export function AlertCard({
  alert,
  index,
  onMarkRead,
  isPending = false,
}: AlertCardProps) {
  const kind = detectKind(alert);
  const cfg = severityConfig[alert.severity];
  const timeAgo = formatTimeAgo(alert.createdAt);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.05 }}
    >
      <Card
        className={cn(
          "transition-smooth border",
          alert.read ? "bg-card border-border" : cfg.unreadBg,
          !alert.read && "shadow-subtle",
        )}
        data-ocid={`alerts.alert_card.${index}`}
      >
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            {/* Icon bubble */}
            <div
              className={cn(
                "mt-0.5 h-9 w-9 rounded-xl flex items-center justify-center shrink-0",
                alert.read ? "bg-muted" : cfg.iconBg,
              )}
            >
              <AlertIcon kind={kind} severity={alert.severity} />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Title row */}
              <div className="flex items-start gap-2 justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p
                      className={cn(
                        "font-semibold text-sm leading-snug",
                        alert.read
                          ? "text-muted-foreground"
                          : "text-foreground",
                      )}
                    >
                      {alert.title}
                    </p>
                    {!alert.read && (
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-[9px] font-bold uppercase px-1.5 py-0 h-4 leading-none",
                          cfg.badgeClass,
                        )}
                      >
                        {cfg.badgeLabel}
                      </Badge>
                    )}
                    {alert.read && (
                      <CheckCircle2 className="h-3 w-3 text-muted-foreground/40 shrink-0" />
                    )}
                  </div>

                  {/* Message */}
                  <p
                    className={cn(
                      "text-xs mt-1 leading-relaxed",
                      alert.read
                        ? "text-muted-foreground/60"
                        : "text-muted-foreground",
                    )}
                  >
                    {alert.message}
                  </p>
                </div>
              </div>

              {/* Footer row */}
              <div className="flex items-center justify-between mt-3 gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  {/* Kind chip */}
                  <span
                    className={cn(
                      "text-[10px] font-medium px-1.5 py-0.5 rounded-md",
                      kind === "low_moisture" &&
                        "bg-primary/10 text-primary/70",
                      kind === "rain_skip" && "bg-primary/10 text-primary/70",
                      kind === "overdue" &&
                        "bg-chart-3/15 text-chart-3 opacity-90",
                      kind === "general" && "bg-muted text-muted-foreground",
                    )}
                  >
                    {kind === "low_moisture" && "Low moisture"}
                    {kind === "rain_skip" && "Rain skip"}
                    {kind === "overdue" && "Overdue"}
                    {kind === "general" && "General"}
                  </span>
                  <span className="text-[10px] text-muted-foreground/50">
                    {timeAgo}
                  </span>
                </div>

                {!alert.read && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 text-[11px] px-2 text-primary hover:bg-primary/10 shrink-0"
                    onClick={() => onMarkRead(alert.id)}
                    disabled={isPending}
                    data-ocid={`alerts.mark_read_button.${index}`}
                  >
                    Mark read
                  </Button>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
