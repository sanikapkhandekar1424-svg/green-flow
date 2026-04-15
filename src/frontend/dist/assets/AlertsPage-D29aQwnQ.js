import { j as jsxRuntimeExports, c as cn, r as reactExports, S as Skeleton, b as ue } from "./index-BPGoZcIz.js";
import { c as createLucideIcon, C as Card, b as CardContent, B as Badge, e as Button, D as Droplets, P as Primitive, h as useListAlerts, G as useMarkAlertRead, i as useMarkAllAlertsRead } from "./button-HETznVDX.js";
import { m as motion } from "./proxy-C-1D3nkG.js";
import { C as CloudRain } from "./cloud-rain-DaUFsCuL.js";
import { T as Timer } from "./timer-DwRLrNpM.js";
import { T as TriangleAlert, B as Bell } from "./triangle-alert-3sZvcPzh.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742",
      key: "178tsu"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  ["path", { d: "M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05", key: "1hqiys" }]
];
const BellOff = createLucideIcon("bell-off", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
];
const CheckCheck = createLucideIcon("check-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode);
function detectKind(alert) {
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
const severityConfig = {
  critical: {
    unreadBg: "bg-destructive/5 border-destructive/20",
    iconBg: "bg-destructive/10",
    badgeClass: "bg-destructive/10 border-destructive/25 text-destructive hover:bg-destructive/15",
    badgeLabel: "Critical"
  },
  warning: {
    unreadBg: "bg-accent/8 border-accent/30",
    iconBg: "bg-accent/15",
    badgeClass: "bg-accent/15 border-accent/30 text-accent-foreground hover:bg-accent/20",
    badgeLabel: "Warning"
  },
  info: {
    unreadBg: "bg-primary/5 border-primary/20",
    iconBg: "bg-primary/10",
    badgeClass: "bg-primary/10 border-primary/20 text-primary hover:bg-primary/15",
    badgeLabel: "Info"
  }
};
function AlertIcon({
  kind,
  severity
}) {
  const sizeClass = "h-4 w-4";
  const colorClass = severity === "critical" ? "text-destructive" : severity === "warning" ? "text-accent-foreground" : "text-primary";
  if (kind === "low_moisture")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { className: cn(sizeClass, colorClass) });
  if (kind === "rain_skip")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(CloudRain, { className: cn(sizeClass, colorClass) });
  if (kind === "overdue")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Timer, { className: cn(sizeClass, colorClass) });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: cn(sizeClass, colorClass) });
}
function formatTimeAgo(createdAt) {
  const ms = Date.now() - Number(createdAt / 1000000n);
  const minutes = Math.floor(ms / 6e4);
  if (minutes < 2) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
function AlertCard({
  alert,
  index,
  onMarkRead,
  isPending = false
}) {
  const kind = detectKind(alert);
  const cfg = severityConfig[alert.severity];
  const timeAgo = formatTimeAgo(alert.createdAt);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.25, delay: index * 0.05 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: cn(
            "transition-smooth border",
            alert.read ? "bg-card border-border" : cfg.unreadBg,
            !alert.read && "shadow-subtle"
          ),
          "data-ocid": `alerts.alert_card.${index}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: cn(
                  "mt-0.5 h-9 w-9 rounded-xl flex items-center justify-center shrink-0",
                  alert.read ? "bg-muted" : cfg.iconBg
                ),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(AlertIcon, { kind, severity: alert.severity })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-start gap-2 justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: cn(
                        "font-semibold text-sm leading-snug",
                        alert.read ? "text-muted-foreground" : "text-foreground"
                      ),
                      children: alert.title
                    }
                  ),
                  !alert.read && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: cn(
                        "text-[9px] font-bold uppercase px-1.5 py-0 h-4 leading-none",
                        cfg.badgeClass
                      ),
                      children: cfg.badgeLabel
                    }
                  ),
                  alert.read && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3 text-muted-foreground/40 shrink-0" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: cn(
                      "text-xs mt-1 leading-relaxed",
                      alert.read ? "text-muted-foreground/60" : "text-muted-foreground"
                    ),
                    children: alert.message
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3 gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: cn(
                        "text-[10px] font-medium px-1.5 py-0.5 rounded-md",
                        kind === "low_moisture" && "bg-primary/10 text-primary/70",
                        kind === "rain_skip" && "bg-primary/10 text-primary/70",
                        kind === "overdue" && "bg-chart-3/15 text-chart-3 opacity-90",
                        kind === "general" && "bg-muted text-muted-foreground"
                      ),
                      children: [
                        kind === "low_moisture" && "Low moisture",
                        kind === "rain_skip" && "Rain skip",
                        kind === "overdue" && "Overdue",
                        kind === "general" && "General"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/50", children: timeAgo })
                ] }),
                !alert.read && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: "h-6 text-[11px] px-2 text-primary hover:bg-primary/10 shrink-0",
                    onClick: () => onMarkRead(alert.id),
                    disabled: isPending,
                    "data-ocid": `alerts.mark_read_button.${index}`,
                    children: "Mark read"
                  }
                )
              ] })
            ] })
          ] }) })
        }
      )
    }
  );
}
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
const FILTER_TABS = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "critical", label: "Critical" },
  { id: "warning", label: "Warning" },
  { id: "info", label: "Info" }
];
function filterAlerts(alerts, tab) {
  switch (tab) {
    case "unread":
      return alerts.filter((a) => !a.read);
    case "critical":
    case "warning":
    case "info":
      return alerts.filter((a) => a.severity === tab);
    default:
      return alerts;
  }
}
function StatCard({
  icon: Icon,
  label,
  value,
  colorClass,
  bgClass
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn(
          "h-10 w-10 rounded-xl flex items-center justify-center shrink-0",
          bgClass
        ),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: cn("h-5 w-5", colorClass) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display leading-none", children: value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: label })
    ] })
  ] }) });
}
function AlertsPage() {
  const { data: alerts = [], isLoading } = useListAlerts();
  const markRead = useMarkAlertRead();
  const markAllRead = useMarkAllAlertsRead();
  const [activeTab, setActiveTab] = reactExports.useState("all");
  const unreadAlerts = alerts.filter((a) => !a.read);
  const criticalCount = alerts.filter(
    (a) => a.severity === "critical" && !a.read
  ).length;
  const warningCount = alerts.filter(
    (a) => a.severity === "warning" && !a.read
  ).length;
  const rainSkipCount = alerts.filter(
    (a) => a.title.toLowerCase().includes("rain") || a.message.toLowerCase().includes("rain")
  ).length;
  const overdueCount = alerts.filter(
    (a) => a.title.toLowerCase().includes("overdue") || a.title.toLowerCase().includes("not watered") || a.message.toLowerCase().includes("days")
  ).length;
  const filtered = filterAlerts(alerts, activeTab);
  const filteredUnread = filtered.filter((a) => !a.read);
  const filteredRead = filtered.filter((a) => a.read);
  function handleMarkRead(id) {
    markRead.mutate(id, {
      onSuccess: () => ue.success("Alert marked as read."),
      onError: () => ue.error("Failed to mark alert.")
    });
  }
  function handleMarkAllRead() {
    markAllRead.mutate(void 0, {
      onSuccess: () => ue.success("All alerts marked as read."),
      onError: () => ue.error("Failed to mark all alerts.")
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 md:p-6 lg:p-8 max-w-4xl mx-auto",
      "data-ocid": "alerts.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.3 },
            className: "flex items-center justify-between gap-4 flex-wrap mb-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold tracking-tight", children: "Alerts" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Monitor garden health and irrigation issues across all your zones." })
              ] }),
              unreadAlerts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "gap-2 shrink-0",
                  onClick: handleMarkAllRead,
                  disabled: markAllRead.isPending,
                  "data-ocid": "alerts.mark_all_read_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { className: "h-4 w-4" }),
                    "Mark all read",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-[10px] ml-0.5 px-1.5", children: unreadAlerts.length })
                  ]
                }
              )
            ]
          }
        ),
        !isLoading && alerts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.3, delay: 0.05 },
            className: "grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6",
            "data-ocid": "alerts.stats_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: Droplets,
                  label: "Low moisture",
                  value: criticalCount + warningCount,
                  colorClass: "text-destructive",
                  bgClass: "bg-destructive/10"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: CloudRain,
                  label: "Rain skips",
                  value: rainSkipCount,
                  colorClass: "text-primary",
                  bgClass: "bg-primary/10"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: Timer,
                  label: "Overdue",
                  value: overdueCount,
                  colorClass: "text-chart-3",
                  bgClass: "bg-chart-3/10"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: Bell,
                  label: "Total unread",
                  value: unreadAlerts.length,
                  colorClass: "text-accent-foreground",
                  bgClass: "bg-accent/15"
                }
              )
            ]
          }
        ),
        !isLoading && alerts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration: 0.25, delay: 0.1 },
            className: "flex items-center gap-1.5 mb-5 overflow-x-auto pb-1",
            "data-ocid": "alerts.filter_tabs",
            children: FILTER_TABS.map((tab) => {
              const count = tab.id === "unread" ? unreadAlerts.length : tab.id === "critical" ? alerts.filter((a) => a.severity === "critical").length : tab.id === "warning" ? alerts.filter((a) => a.severity === "warning").length : tab.id === "info" ? alerts.filter((a) => a.severity === "info").length : alerts.length;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveTab(tab.id),
                  onKeyDown: (e) => e.key === "Enter" && setActiveTab(tab.id),
                  className: cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150 shrink-0",
                    activeTab === tab.id ? "bg-primary text-primary-foreground shadow-sm" : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  ),
                  "data-ocid": `alerts.${tab.id}_tab`,
                  children: [
                    tab.label,
                    count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: cn(
                          "text-[9px] font-bold px-1 py-0.5 rounded-sm min-w-4 text-center leading-none",
                          activeTab === tab.id ? "bg-primary-foreground/20 text-primary-foreground" : "bg-foreground/10 text-foreground/60"
                        ),
                        children: count
                      }
                    )
                  ]
                },
                tab.id
              );
            })
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "alerts.loading_state", children: ["a", "b", "c", "d"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-[88px] rounded-xl" }, k)) }) : alerts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "py-20 text-center bg-muted/30 border-dashed",
            "data-ocid": "alerts.empty_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BellOff, { className: "h-8 w-8 text-primary/50" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-lg font-display", children: "All clear!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 max-w-xs mx-auto", children: "No alerts right now. Your gardens are healthy and all zones are operating normally." })
              ] })
            ] }) })
          }
        ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "py-14 text-center bg-muted/20 border-dashed",
            "data-ocid": "alerts.filtered_empty_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
              "No",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: activeTab === "unread" ? "unread" : activeTab }),
              " ",
              "alerts found."
            ] }) })
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "alerts.list_section", children: [
          filteredUnread.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "alerts.unread_section", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-sm text-foreground", children: "Unread" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "destructive",
                  className: "text-[10px] h-5 min-w-5 px-1.5 leading-none",
                  children: filteredUnread.length
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "alerts.unread_list", children: filteredUnread.map((alert, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertCard,
              {
                alert,
                index: i + 1,
                onMarkRead: handleMarkRead,
                isPending: markRead.isPending
              },
              alert.id
            )) })
          ] }),
          filteredUnread.length > 0 && filteredRead.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-2" }),
          filteredRead.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "alerts.read_section", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-sm text-muted-foreground mb-3", children: "Earlier" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "alerts.read_list", children: filteredRead.map((alert, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertCard,
              {
                alert,
                index: i + 1,
                onMarkRead: handleMarkRead,
                isPending: markRead.isPending
              },
              alert.id
            )) })
          ] })
        ] })
      ]
    }
  );
}
export {
  AlertsPage as default
};
