import { j as jsxRuntimeExports, c as cn, L as Link, S as Skeleton, r as reactExports, u as useQueryClient, a as useNavigate } from "./index-BPGoZcIz.js";
import { c as createLucideIcon, C as Card, a as CardHeader, B as Badge, b as CardContent, u as useWeatherData, d as CardTitle, D as Droplets, e as Button, f as useListGardens, g as useListZones, h as useListAlerts, i as useMarkAllAlertsRead } from "./button-HETznVDX.js";
import { S as Sprout, M as MapPin, u as useDirection, a as useControllableState, P as Primitive, b as useId, c as composeEventHandlers, d as createContextScope, e as Presence, X } from "./select-BOMnjwEB.js";
import { T as TriangleAlert } from "./triangle-alert-3sZvcPzh.js";
import { R as Root, I as Item, c as createRovingFocusGroupScope, L as Layout } from "./Layout-CCpenI4d.js";
import { Z as ZoneCard } from "./ZoneCard-CtNogAOD.js";
import { m as motion } from "./proxy-C-1D3nkG.js";
import "./timer-DwRLrNpM.js";
import "./zap-FsmpixyV.js";
import "./trash-2-yKFQuAVo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" }]
];
const Cloud = createLucideIcon("cloud", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
];
const Thermometer = createLucideIcon("thermometer", __iconNode);
function GardenCard({ garden, zones, alerts, index }) {
  const wateringCount = zones.filter((z) => z.isWatering).length;
  const warningCount = zones.filter(
    (z) => z.status === "warning" || z.status === "error"
  ).length;
  const unreadAlerts = alerts.filter(
    (a) => a.gardenId === garden.id && !a.read
  ).length;
  const avgMoisture = zones.length > 0 ? Math.round(zones.reduce((s, z) => s + z.soilMoisture, 0) / zones.length) : 0;
  const nextZone = zones.filter((z) => z.nextScheduled !== null).sort((a, b) => {
    const an = a.nextScheduled ?? 0n;
    const bn = b.nextScheduled ?? 0n;
    return an < bn ? -1 : an > bn ? 1 : 0;
  }).at(0);
  function formatNextTime(ns) {
    const ms = Number(ns / 1000000n);
    const diff = ms - Date.now();
    if (diff < 0) return "overdue";
    if (diff < 36e5) return `${Math.floor(diff / 6e4)}m`;
    if (diff < 864e5) return `${Math.floor(diff / 36e5)}h`;
    return `${Math.floor(diff / 864e5)}d`;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: cn(
        "shadow-subtle border hover:shadow-md transition-smooth group",
        wateringCount > 0 && "border-primary/25 bg-primary/[0.02]",
        warningCount > 0 && wateringCount === 0 && "border-accent/25"
      ),
      "data-ocid": `garden.card.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2 pt-4 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sprout, { className: "h-3.5 w-3.5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm truncate group-hover:text-primary transition-colors", children: garden.name })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-1.5 ml-9", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 text-muted-foreground shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground truncate", children: garden.location })
            ] })
          ] }),
          unreadAlerts > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "destructive",
              className: "shrink-0 h-5 min-w-5 px-1.5 text-[10px]",
              "data-ocid": `garden.alert_badge.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-2.5 w-2.5 mr-0.5" }),
                unreadAlerts
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "px-4 pb-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-md px-2 py-2 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-bold font-display", children: zones.length }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Zones" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-md px-2 py-2 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: cn(
                    "text-base font-bold font-display",
                    wateringCount > 0 ? "text-primary" : ""
                  ),
                  children: wateringCount
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Active" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-md px-2 py-2 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base font-bold font-display", children: [
                avgMoisture,
                "%"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Avg H₂O" })
            ] })
          ] }),
          (nextZone == null ? void 0 : nextZone.nextScheduled) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs bg-secondary/20 rounded-md px-2.5 py-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
              "Next: ",
              nextZone.name
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-primary", children: formatNextTime(nextZone.nextScheduled) })
          ] }),
          warningCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-accent-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3 w-3 text-accent shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              warningCount,
              " zone",
              warningCount > 1 ? "s" : "",
              " need attention"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/gardens",
              className: "block text-center text-[11px] font-medium text-primary/70 hover:text-primary transition-colors pt-0.5",
              "data-ocid": `garden.view_link.${index}`,
              children: "View garden →"
            }
          )
        ] })
      ]
    }
  );
}
function WeatherWidget({ gardenId }) {
  const {
    data: weather,
    isLoading,
    refetch,
    isFetching
  } = useWeatherData(gardenId);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "shadow-subtle", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full" })
      ] })
    ] });
  }
  if (!weather) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "py-6 text-center text-muted-foreground text-sm", children: "No weather data available." }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "shadow-subtle", "data-ocid": "weather.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-2 flex flex-row items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Cloud, { className: "h-4 w-4 text-primary" }),
        "Weather"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        weather.willRain && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "secondary",
            className: "text-[10px] px-1.5 py-0 gap-1 bg-secondary/50",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { className: "h-2.5 w-2.5" }),
              "Rain today"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "icon",
            className: "h-6 w-6 text-muted-foreground hover:text-foreground",
            onClick: () => void refetch(),
            disabled: isFetching,
            "aria-label": "Refresh weather",
            "data-ocid": "weather.refresh_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              RefreshCw,
              {
                className: `h-3 w-3 ${isFetching ? "animate-spin" : ""}`
              }
            )
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3 pt-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: "⛅" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-bold font-display", children: [
                weather.temperatureCelsius,
                "°"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "C" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Thermometer, { className: "h-3 w-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Feels like ",
                weather.temperatureCelsius - 1,
                "°"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { className: "h-3 w-3 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              weather.humidity,
              "% humidity"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: weather.precipitationMm > 0 ? `${weather.precipitationMm}mm today` : "No rain today" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-1 pt-1 border-t border-border/60", children: weather.forecast.map((day) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center gap-0.5 py-1.5 rounded-md",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-medium text-muted-foreground", children: day.date }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base leading-none", children: day.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] font-semibold", children: [
              day.high,
              "°"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground", children: [
              day.low,
              "°"
            ] }),
            day.precipitationMm > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[9px] text-primary/70", children: [
              day.precipitationMm,
              "mm"
            ] })
          ]
        },
        day.date
      )) })
    ] })
  ] });
}
var TABS_NAME = "Tabs";
var [createTabsContext] = createContextScope(TABS_NAME, [
  createRovingFocusGroupScope
]);
var useRovingFocusGroupScope = createRovingFocusGroupScope();
var [TabsProvider, useTabsContext] = createTabsContext(TABS_NAME);
var Tabs$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeTabs,
      value: valueProp,
      onValueChange,
      defaultValue,
      orientation = "horizontal",
      dir,
      activationMode = "automatic",
      ...tabsProps
    } = props;
    const direction = useDirection(dir);
    const [value, setValue] = useControllableState({
      prop: valueProp,
      onChange: onValueChange,
      defaultProp: defaultValue ?? "",
      caller: TABS_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      TabsProvider,
      {
        scope: __scopeTabs,
        baseId: useId(),
        value,
        onValueChange: setValue,
        orientation,
        dir: direction,
        activationMode,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.div,
          {
            dir: direction,
            "data-orientation": orientation,
            ...tabsProps,
            ref: forwardedRef
          }
        )
      }
    );
  }
);
Tabs$1.displayName = TABS_NAME;
var TAB_LIST_NAME = "TabsList";
var TabsList$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeTabs, loop = true, ...listProps } = props;
    const context = useTabsContext(TAB_LIST_NAME, __scopeTabs);
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeTabs);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Root,
      {
        asChild: true,
        ...rovingFocusGroupScope,
        orientation: context.orientation,
        dir: context.dir,
        loop,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.div,
          {
            role: "tablist",
            "aria-orientation": context.orientation,
            ...listProps,
            ref: forwardedRef
          }
        )
      }
    );
  }
);
TabsList$1.displayName = TAB_LIST_NAME;
var TRIGGER_NAME = "TabsTrigger";
var TabsTrigger$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeTabs, value, disabled = false, ...triggerProps } = props;
    const context = useTabsContext(TRIGGER_NAME, __scopeTabs);
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeTabs);
    const triggerId = makeTriggerId(context.baseId, value);
    const contentId = makeContentId(context.baseId, value);
    const isSelected = value === context.value;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Item,
      {
        asChild: true,
        ...rovingFocusGroupScope,
        focusable: !disabled,
        active: isSelected,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.button,
          {
            type: "button",
            role: "tab",
            "aria-selected": isSelected,
            "aria-controls": contentId,
            "data-state": isSelected ? "active" : "inactive",
            "data-disabled": disabled ? "" : void 0,
            disabled,
            id: triggerId,
            ...triggerProps,
            ref: forwardedRef,
            onMouseDown: composeEventHandlers(props.onMouseDown, (event) => {
              if (!disabled && event.button === 0 && event.ctrlKey === false) {
                context.onValueChange(value);
              } else {
                event.preventDefault();
              }
            }),
            onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
              if ([" ", "Enter"].includes(event.key)) context.onValueChange(value);
            }),
            onFocus: composeEventHandlers(props.onFocus, () => {
              const isAutomaticActivation = context.activationMode !== "manual";
              if (!isSelected && !disabled && isAutomaticActivation) {
                context.onValueChange(value);
              }
            })
          }
        )
      }
    );
  }
);
TabsTrigger$1.displayName = TRIGGER_NAME;
var CONTENT_NAME = "TabsContent";
var TabsContent = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeTabs, value, forceMount, children, ...contentProps } = props;
    const context = useTabsContext(CONTENT_NAME, __scopeTabs);
    const triggerId = makeTriggerId(context.baseId, value);
    const contentId = makeContentId(context.baseId, value);
    const isSelected = value === context.value;
    const isMountAnimationPreventedRef = reactExports.useRef(isSelected);
    reactExports.useEffect(() => {
      const rAF = requestAnimationFrame(() => isMountAnimationPreventedRef.current = false);
      return () => cancelAnimationFrame(rAF);
    }, []);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || isSelected, children: ({ present }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.div,
      {
        "data-state": isSelected ? "active" : "inactive",
        "data-orientation": context.orientation,
        role: "tabpanel",
        "aria-labelledby": triggerId,
        hidden: !present,
        id: contentId,
        tabIndex: 0,
        ...contentProps,
        ref: forwardedRef,
        style: {
          ...props.style,
          animationDuration: isMountAnimationPreventedRef.current ? "0s" : void 0
        },
        children: present && children
      }
    ) });
  }
);
TabsContent.displayName = CONTENT_NAME;
function makeTriggerId(baseId, value) {
  return `${baseId}-trigger-${value}`;
}
function makeContentId(baseId, value) {
  return `${baseId}-content-${value}`;
}
var Root2 = Tabs$1;
var List = TabsList$1;
var Trigger = TabsTrigger$1;
function Tabs({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root2,
    {
      "data-slot": "tabs",
      className: cn("flex flex-col gap-2", className),
      ...props
    }
  );
}
function TabsList({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    List,
    {
      "data-slot": "tabs-list",
      className: cn(
        "bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]",
        className
      ),
      ...props
    }
  );
}
function TabsTrigger({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Trigger,
    {
      "data-slot": "tabs-trigger",
      className: cn(
        "data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      ),
      ...props
    }
  );
}
function GardenSkeletonCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded-md" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded-md" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded-md" })
    ] })
  ] }) });
}
function DashboardPage() {
  var _a;
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [selectedGardenId, setSelectedGardenId] = reactExports.useState(null);
  const [alertDismissed, setAlertDismissed] = reactExports.useState(false);
  const { data: gardens, isLoading: gardensLoading } = useListGardens();
  const { data: zones, isLoading: zonesLoading } = useListZones();
  const { data: alerts } = useListAlerts();
  const markAllRead = useMarkAllAlertsRead();
  const activeGardenId = selectedGardenId ?? ((_a = gardens == null ? void 0 : gardens[0]) == null ? void 0 : _a.id) ?? null;
  const activeGarden = (gardens == null ? void 0 : gardens.find((g) => g.id === activeGardenId)) ?? null;
  const activeZones = (zones == null ? void 0 : zones.filter((z) => z.gardenId === activeGardenId)) ?? [];
  const unreadAlerts = (alerts == null ? void 0 : alerts.filter((a) => !a.read)) ?? [];
  const wateringZones = activeZones.filter((z) => z.isWatering);
  const isLoading = gardensLoading || zonesLoading;
  const handleRefresh = () => {
    void qc.invalidateQueries({ queryKey: ["gardens"] });
    void qc.invalidateQueries({ queryKey: ["zones"] });
    void qc.invalidateQueries({ queryKey: ["alerts"] });
    void qc.invalidateQueries({ queryKey: ["weather"] });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 md:p-6 space-y-5 max-w-7xl mx-auto",
      "data-ocid": "dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl md:text-3xl", children: "Garden Dashboard" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Smart irrigation overview for your urban gardens" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-1.5 shrink-0 h-8 text-xs",
              onClick: handleRefresh,
              "data-ocid": "dashboard.refresh_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" }),
                "Refresh"
              ]
            }
          )
        ] }),
        unreadAlerts.length > 0 && !alertDismissed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            "data-ocid": "dashboard.alert_banner",
            className: "flex items-center justify-between gap-3 rounded-lg border border-accent/30 bg-accent/10 px-4 py-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 text-accent shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-accent-foreground truncate", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold", children: [
                    unreadAlerts.length,
                    " unread alert",
                    unreadAlerts.length > 1 ? "s" : ""
                  ] }),
                  " — ",
                  unreadAlerts[0].title,
                  unreadAlerts.length > 1 && ` and ${unreadAlerts.length - 1} more`
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: "h-7 text-xs text-accent-foreground/80 hover:text-accent-foreground px-2",
                    onClick: () => markAllRead.mutate(),
                    "data-ocid": "dashboard.mark_all_read_button",
                    children: "Mark all read"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "icon",
                    className: "h-7 w-7 text-accent-foreground/60 hover:text-accent-foreground",
                    onClick: () => setAlertDismissed(true),
                    "aria-label": "Dismiss alert banner",
                    "data-ocid": "dashboard.dismiss_alert_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
                  }
                )
              ] })
            ]
          }
        ),
        !isLoading && (!gardens || gardens.length === 0) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.97 },
            animate: { opacity: 1, scale: 1 },
            "data-ocid": "dashboard.empty_state",
            className: "flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sprout, { className: "h-8 w-8 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl mb-2", children: "No gardens yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs mb-6", children: "Add your first garden to start monitoring soil moisture and scheduling automated watering." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  className: "gap-2",
                  "data-ocid": "dashboard.add_garden_button",
                  onClick: () => void navigate({ to: "/gardens" }),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { className: "h-4 w-4" }),
                    "Add your first garden"
                  ]
                }
              )
            ]
          }
        ),
        (isLoading || gardens && gardens.length > 0) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-3 gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "xl:col-span-2 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3", children: "My Gardens" }),
              isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(GardenSkeletonCard, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx(GardenSkeletonCard, {})
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: gardens.map((garden, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                GardenCard,
                {
                  garden,
                  zones: (zones == null ? void 0 : zones.filter(
                    (z) => z.gardenId === garden.id
                  )) ?? [],
                  alerts: alerts ?? [],
                  index: idx + 1
                },
                garden.id
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-widest", children: "Zone Status" }),
                gardens && gardens.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Tabs,
                  {
                    value: activeGardenId ?? "",
                    onValueChange: (v) => setSelectedGardenId(v),
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      TabsList,
                      {
                        className: "h-7 text-xs",
                        "data-ocid": "dashboard.garden_filter.tab",
                        children: gardens.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          TabsTrigger,
                          {
                            value: g.id,
                            className: "text-xs px-2.5 h-5",
                            "data-ocid": `dashboard.garden_tab.${g.id}`,
                            children: g.name
                          },
                          g.id
                        ))
                      }
                    )
                  }
                )
              ] }),
              wateringZones.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  className: "flex items-center gap-2 mb-3 rounded-md border border-primary/25 bg-primary/[0.08] px-3 py-2",
                  "data-ocid": "dashboard.watering_status",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-primary animate-pulse" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-primary font-medium", children: [
                      "Watering active —",
                      " ",
                      wateringZones.map((z) => z.name).join(", ")
                    ] })
                  ]
                }
              ),
              isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-1/2" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-16 rounded-full" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" })
              ] }) }, i)) }) : activeZones.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                Card,
                {
                  className: "shadow-subtle border-dashed",
                  "data-ocid": "zone.empty_state",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "py-10 text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { className: "h-8 w-8 text-muted-foreground/40 mx-auto mb-3" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No zones configured for this garden yet." })
                  ] })
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
                  "data-ocid": "dashboard.zones_list",
                  children: activeZones.map((zone, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, y: 12 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: idx * 0.06 },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ZoneCard, { zone, index: idx + 1 })
                    },
                    zone.id
                  ))
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
            activeGardenId && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3", children: "Weather" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(WeatherWidget, { gardenId: activeGardenId })
            ] }),
            activeGarden && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3", children: "Quick Stats" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4 space-y-2", children: [
                {
                  label: "Total zones",
                  value: `${activeZones.length}`,
                  highlight: false
                },
                {
                  label: "Currently watering",
                  value: `${wateringZones.length}`,
                  highlight: wateringZones.length > 0
                },
                {
                  label: "Avg soil moisture",
                  value: activeZones.length > 0 ? `${Math.round(
                    activeZones.reduce(
                      (s, z) => s + z.soilMoisture,
                      0
                    ) / activeZones.length
                  )}%` : "—",
                  highlight: false
                },
                {
                  label: "Needs attention",
                  value: `${activeZones.filter((z) => z.status === "warning" || z.status === "error").length}`,
                  highlight: activeZones.some(
                    (z) => z.status === "warning" || z.status === "error"
                  )
                }
              ].map(({ label, value, highlight }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between py-1.5 border-b border-border/50 last:border-0",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `text-sm font-semibold ${highlight ? "text-primary" : ""}`,
                        children: value
                      }
                    )
                  ]
                },
                label
              )) }) })
            ] }),
            alerts && alerts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3", children: "Recent Alerts" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-3 space-y-2", children: alerts.slice(0, 3).map((alert, alertIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `rounded-md px-3 py-2 border text-xs ${alert.severity === "critical" ? "bg-destructive/[0.08] border-destructive/20" : alert.severity === "warning" ? "bg-accent/10 border-accent/20" : "bg-muted/60 border-border"}`,
                  "data-ocid": `alert.item.${alertIdx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        TriangleAlert,
                        {
                          className: `h-3 w-3 shrink-0 ${alert.severity === "critical" ? "text-destructive" : alert.severity === "warning" ? "text-accent" : "text-muted-foreground"}`
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold truncate", children: alert.title }),
                      !alert.read && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          variant: "secondary",
                          className: "text-[8px] px-1 py-0 h-3.5 ml-auto shrink-0",
                          children: "New"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground line-clamp-2 pl-4", children: alert.message })
                  ]
                },
                alert.id
              )) }) })
            ] })
          ] })
        ] })
      ]
    }
  ) });
}
export {
  DashboardPage as default
};
