import { j as jsxRuntimeExports, c as cn } from "./index-BPGoZcIz.js";
import { c as createLucideIcon, p as useStartWatering, q as useStopWatering, C as Card, b as CardContent, B as Badge, e as Button } from "./button-HETznVDX.js";
import { T as Timer } from "./timer-DwRLrNpM.js";
import { Z as Zap } from "./zap-FsmpixyV.js";
import { P as Pen, T as Trash2 } from "./trash-2-yKFQuAVo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]];
const Play = createLucideIcon("play", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
];
const Square = createLucideIcon("square", __iconNode);
function getMoistureColor(value) {
  if (value >= 50) return "oklch(0.55 0.18 150)";
  if (value >= 30) return "oklch(0.74 0.18 45)";
  return "oklch(0.55 0.22 25)";
}
function getMoistureTrackColor(value) {
  if (value >= 50) return "oklch(0.85 0.08 150)";
  if (value >= 30) return "oklch(0.88 0.08 70)";
  return "oklch(0.88 0.08 30)";
}
function MoistureRing({
  value,
  size = 72,
  strokeWidth = 7
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedValue = Math.max(0, Math.min(100, value));
  const dashOffset = circumference - clampedValue / 100 * circumference;
  const center = size / 2;
  const color = getMoistureColor(clampedValue);
  const trackColor = getMoistureTrackColor(clampedValue);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative flex items-center justify-center",
      style: { width: size, height: size },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            width: size,
            height: size,
            viewBox: `0 0 ${size} ${size}`,
            className: "-rotate-90",
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  cx: center,
                  cy: center,
                  r: radius,
                  fill: "none",
                  stroke: trackColor,
                  strokeWidth
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  cx: center,
                  cy: center,
                  r: radius,
                  fill: "none",
                  stroke: color,
                  strokeWidth,
                  strokeLinecap: "round",
                  strokeDasharray: circumference,
                  strokeDashoffset: dashOffset,
                  style: {
                    transition: "stroke-dashoffset 0.6s cubic-bezier(0.4, 0, 0.2, 1)"
                  }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "text-sm font-bold font-mono leading-none",
              style: { color },
              children: [
                clampedValue,
                "%"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground leading-none mt-0.5", children: "H₂O" })
        ] })
      ]
    }
  );
}
const STATUS_CONFIG = {
  watering: {
    label: "Watering",
    class: "bg-primary/10 text-primary border-primary/20",
    dot: "bg-primary animate-pulse"
  },
  active: {
    label: "Active",
    class: "bg-secondary/30 text-secondary-foreground border-secondary/40",
    dot: "bg-primary"
  },
  idle: {
    label: "Idle",
    class: "bg-muted text-muted-foreground border-border",
    dot: "bg-muted-foreground"
  },
  warning: {
    label: "Warning",
    class: "bg-accent/15 text-accent-foreground border-accent/30",
    dot: "bg-accent animate-pulse"
  },
  error: {
    label: "Error",
    class: "bg-destructive/10 text-destructive border-destructive/20",
    dot: "bg-destructive animate-pulse"
  }
};
const ZONE_TYPE_LABELS = {
  container: "Container",
  bed: "Garden Bed",
  raised_bed: "Raised Bed",
  lawn: "Lawn",
  greenhouse: "Greenhouse"
};
function formatRelativeTime(ns) {
  const ms = Number(ns / 1000000n);
  const now = Date.now();
  const diff = now - ms;
  if (diff < 6e4) return "just now";
  if (diff < 36e5) return `${Math.floor(diff / 6e4)}m ago`;
  if (diff < 864e5) return `${Math.floor(diff / 36e5)}h ago`;
  return `${Math.floor(diff / 864e5)}d ago`;
}
function formatUpcomingTime(ns) {
  const ms = Number(ns / 1000000n);
  const now = Date.now();
  const diff = ms - now;
  if (diff < 0) return "overdue";
  if (diff < 36e5) return `in ${Math.floor(diff / 6e4)}m`;
  if (diff < 864e5) return `in ${Math.floor(diff / 36e5)}h`;
  return `in ${Math.floor(diff / 864e5)}d`;
}
function ZoneCard({
  zone,
  index,
  onEdit,
  onDelete,
  gardenIndex
}) {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: cn(
        "shadow-subtle border transition-smooth hover:shadow-md",
        zone.isWatering && "border-primary/30 bg-primary/5",
        zone.status === "warning" && !zone.isWatering && "border-accent/30"
      ),
      "data-ocid": `zone.item.${index}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm truncate", children: zone.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: cn(
                    "inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[10px] font-medium shrink-0",
                    status.class
                  ),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("h-1.5 w-1.5 rounded-full", status.dot) }),
                    status.label
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: ZONE_TYPE_LABELS[zone.zoneType] ?? zone.zoneType })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(MoistureRing, { value: zone.soilMoisture, size: 64, strokeWidth: 6 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-md px-2 py-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mb-0.5", children: "Last watered" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium truncate", children: zone.lastWatered ? formatRelativeTime(zone.lastWatered) : "Never" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-md px-2 py-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mb-0.5", children: "Next scheduled" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium truncate", children: zone.nextScheduled ? formatUpcomingTime(zone.nextScheduled) : "—" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-[11px] text-muted-foreground mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Timer, { className: "h-3 w-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              zone.durationMinutes,
              "min run"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3 w-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              zone.totalLiters,
              "L total"
            ] })
          ] }),
          zone.soilMoisture < zone.moistureThreshold && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "destructive",
              className: "text-[9px] px-1 py-0 h-4 font-medium",
              children: "Below threshold"
            }
          )
        ] }),
        onEdit || onDelete ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1 pt-2 border-t border-border", children: [
          onEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              className: "h-7 w-7 text-muted-foreground hover:text-foreground",
              onClick: onEdit,
              "data-ocid": `gardens.edit_zone_button.${gardenIndex ?? 0}.${index}`,
              "aria-label": `Edit zone ${zone.name}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-3.5 w-3.5" })
            }
          ),
          onDelete && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              className: "h-7 w-7 text-muted-foreground hover:text-destructive",
              onClick: onDelete,
              "data-ocid": `gardens.delete_zone_button.${gardenIndex ?? 0}.${index}`,
              "aria-label": `Delete zone ${zone.name}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            className: cn(
              "w-full h-8 text-xs font-semibold gap-1.5 transition-smooth",
              zone.isWatering ? "bg-destructive hover:bg-destructive/90 text-destructive-foreground" : "bg-primary hover:bg-primary/90 text-primary-foreground"
            ),
            onClick: handleToggleWatering,
            disabled: isBusy,
            "aria-label": zone.isWatering ? `Stop watering ${zone.name}` : `Water ${zone.name} now`,
            "data-ocid": zone.isWatering ? `zone.stop_button.${index}` : `zone.water_now_button.${index}`,
            children: isBusy ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : zone.isWatering ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "h-3 w-3 fill-current" }),
              "Stop Watering"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-3 w-3 fill-current" }),
              "Water Now"
            ] })
          }
        )
      ] })
    }
  );
}
export {
  ZoneCard as Z
};
