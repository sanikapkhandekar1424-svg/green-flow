import { r as reactExports, j as jsxRuntimeExports, S as Skeleton, b as ue } from "./index-BPGoZcIz.js";
import { c as createLucideIcon, e as Button, f as useListGardens, j as useCreateGarden, k as useUpdateGarden, l as useDeleteGarden, m as useCreateZone, C as Card, b as CardContent, g as useListZones, n as useDeleteZone, o as useUpdateZone, B as Badge, D as Droplets } from "./button-HETznVDX.js";
import { L as Label, I as Input, f as Select, g as SelectTrigger, h as SelectValue, i as SelectContent, j as SelectItem, S as Sprout, D as Dialog, k as DialogContent, l as DialogHeader, m as DialogTitle, n as DialogFooter, M as MapPin, C as ChevronDown } from "./select-BOMnjwEB.js";
import { Z as ZoneCard } from "./ZoneCard-CtNogAOD.js";
import { P as Plus } from "./plus-CYasRArr.js";
import { P as Pen, T as Trash2 } from "./trash-2-yKFQuAVo.js";
import "./timer-DwRLrNpM.js";
import "./zap-FsmpixyV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
const GARDEN_TYPES = [
  { value: "rooftop", label: "Rooftop Garden" },
  { value: "balcony", label: "Balcony Garden" },
  { value: "backyard", label: "Backyard Garden" },
  { value: "community", label: "Community Plot" },
  { value: "indoor", label: "Indoor Garden" },
  { value: "greenhouse", label: "Greenhouse" }
];
function GardenForm({
  initialValues,
  onSubmit,
  onCancel,
  isPending,
  submitLabel = "Create Garden"
}) {
  const [name, setName] = reactExports.useState((initialValues == null ? void 0 : initialValues.name) ?? "");
  const [location, setLocation] = reactExports.useState((initialValues == null ? void 0 : initialValues.location) ?? "");
  const [gardenType, setGardenType] = reactExports.useState((initialValues == null ? void 0 : initialValues.gardenType) ?? "");
  const [costPer1000L, setCostPer1000L] = reactExports.useState(
    (initialValues == null ? void 0 : initialValues.costPer1000L) ?? 2.5
  );
  const [errors, setErrors] = reactExports.useState({});
  reactExports.useEffect(() => {
    setName((initialValues == null ? void 0 : initialValues.name) ?? "");
    setLocation((initialValues == null ? void 0 : initialValues.location) ?? "");
    setGardenType((initialValues == null ? void 0 : initialValues.gardenType) ?? "");
    setCostPer1000L((initialValues == null ? void 0 : initialValues.costPer1000L) ?? 2.5);
    setErrors({});
  }, [
    initialValues == null ? void 0 : initialValues.name,
    initialValues == null ? void 0 : initialValues.location,
    initialValues == null ? void 0 : initialValues.gardenType,
    initialValues == null ? void 0 : initialValues.costPer1000L
  ]);
  function validate() {
    const errs = {};
    if (!name.trim()) errs.name = "Garden name is required.";
    if (!location.trim()) errs.location = "Location is required.";
    if (!gardenType) errs.gardenType = "Garden type is required.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: name.trim(),
      location: location.trim(),
      gardenType,
      costPer1000L
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "gf-name", children: "Garden Name *" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "gf-name",
          placeholder: "e.g. Rooftop Herb Garden",
          value: name,
          onChange: (e) => setName(e.target.value),
          onBlur: validate,
          "data-ocid": "garden_form.name_input"
        }
      ),
      errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs text-destructive",
          "data-ocid": "garden_form.name_field_error",
          children: errors.name
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "gf-location", children: "Location *" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "gf-location",
          placeholder: "e.g. Berlin, Germany",
          value: location,
          onChange: (e) => setLocation(e.target.value),
          onBlur: validate,
          "data-ocid": "garden_form.location_input"
        }
      ),
      errors.location && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs text-destructive",
          "data-ocid": "garden_form.location_field_error",
          children: errors.location
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Garden Type *" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: gardenType,
          onValueChange: (v) => {
            setGardenType(v);
            setErrors((e) => ({ ...e, gardenType: "" }));
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "garden_form.type_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select type…" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: GARDEN_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t.value, children: t.label }, t.value)) })
          ]
        }
      ),
      errors.gardenType && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs text-destructive",
          "data-ocid": "garden_form.type_field_error",
          children: errors.gardenType
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "gf-cost", children: "Water Cost per 1,000 L (€)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "gf-cost",
          type: "number",
          step: "0.01",
          min: "0",
          value: costPer1000L,
          onChange: (e) => setCostPer1000L(Number.parseFloat(e.target.value) || 0),
          "data-ocid": "garden_form.cost_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onCancel,
          "data-ocid": "garden_form.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: isPending,
          "data-ocid": "garden_form.submit_button",
          children: isPending ? "Saving…" : submitLabel
        }
      )
    ] })
  ] });
}
const ZONE_TYPES = [
  { value: "container", label: "Container / Pot", icon: "🪴" },
  { value: "raised_bed", label: "Raised Bed", icon: "🌱" },
  { value: "bed", label: "In-Ground Bed", icon: "🌿" },
  { value: "lawn", label: "Lawn", icon: "🌾" },
  { value: "greenhouse", label: "Greenhouse", icon: "🏡" }
];
const SOIL_TYPES = [
  { value: "loamy", label: "Loamy" },
  { value: "clay", label: "Clay" },
  { value: "sandy", label: "Sandy" },
  { value: "silty", label: "Silty" },
  { value: "chalky", label: "Chalky" },
  { value: "peaty", label: "Peaty" }
];
function ZoneForm({
  gardenId,
  initialValues,
  onSubmit,
  onCancel,
  isPending,
  submitLabel = "Add Zone"
}) {
  const [name, setName] = reactExports.useState((initialValues == null ? void 0 : initialValues.name) ?? "");
  const [zoneType, setZoneType] = reactExports.useState(
    (initialValues == null ? void 0 : initialValues.zoneType) ?? "container"
  );
  const [plantType, setPlantType] = reactExports.useState((initialValues == null ? void 0 : initialValues.plantType) ?? "");
  const [soilType, setSoilType] = reactExports.useState((initialValues == null ? void 0 : initialValues.soilType) ?? "loamy");
  const [rootDepthCm, setRootDepthCm] = reactExports.useState(
    (initialValues == null ? void 0 : initialValues.rootDepthCm) ?? 20
  );
  const [moistureThreshold, setMoistureThreshold] = reactExports.useState(
    (initialValues == null ? void 0 : initialValues.moistureThreshold) ?? 30
  );
  const [durationMinutes, setDurationMinutes] = reactExports.useState(
    (initialValues == null ? void 0 : initialValues.durationMinutes) ?? 15
  );
  const [errors, setErrors] = reactExports.useState({});
  reactExports.useEffect(() => {
    setName((initialValues == null ? void 0 : initialValues.name) ?? "");
    setZoneType((initialValues == null ? void 0 : initialValues.zoneType) ?? "container");
    setPlantType((initialValues == null ? void 0 : initialValues.plantType) ?? "");
    setSoilType((initialValues == null ? void 0 : initialValues.soilType) ?? "loamy");
    setRootDepthCm((initialValues == null ? void 0 : initialValues.rootDepthCm) ?? 20);
    setMoistureThreshold((initialValues == null ? void 0 : initialValues.moistureThreshold) ?? 30);
    setDurationMinutes((initialValues == null ? void 0 : initialValues.durationMinutes) ?? 15);
    setErrors({});
  }, [
    initialValues == null ? void 0 : initialValues.name,
    initialValues == null ? void 0 : initialValues.zoneType,
    initialValues == null ? void 0 : initialValues.plantType,
    initialValues == null ? void 0 : initialValues.soilType,
    initialValues == null ? void 0 : initialValues.rootDepthCm,
    initialValues == null ? void 0 : initialValues.moistureThreshold,
    initialValues == null ? void 0 : initialValues.durationMinutes
  ]);
  function validate() {
    const errs = {};
    if (!name.trim()) errs.name = "Zone name is required.";
    if (!plantType.trim()) errs.plantType = "Plant type is required.";
    if (moistureThreshold < 0 || moistureThreshold > 100)
      errs.moistureThreshold = "Must be 0–100%.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      gardenId,
      name: name.trim(),
      zoneType,
      moistureThreshold,
      durationMinutes
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 sm:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "zf-name", children: "Zone Name *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "zf-name",
            placeholder: "e.g. Tomato Beds",
            value: name,
            onChange: (e) => setName(e.target.value),
            onBlur: validate,
            "data-ocid": "zone_form.name_input"
          }
        ),
        errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-destructive",
            "data-ocid": "zone_form.name_field_error",
            children: errors.name
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Zone Type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: zoneType,
            onValueChange: (v) => setZoneType(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "zone_form.zone_type_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ZONE_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: t.value, children: [
                t.icon,
                " ",
                t.label
              ] }, t.value)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Soil Type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: soilType, onValueChange: setSoilType, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "zone_form.soil_type_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: SOIL_TYPES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s.value, children: s.label }, s.value)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 sm:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "zf-plant", children: "Plant Type *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "zf-plant",
            placeholder: "e.g. Tomatoes, Basil, Mixed herbs",
            value: plantType,
            onChange: (e) => setPlantType(e.target.value),
            onBlur: validate,
            "data-ocid": "zone_form.plant_type_input"
          }
        ),
        errors.plantType && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-destructive",
            "data-ocid": "zone_form.plant_type_field_error",
            children: errors.plantType
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "zf-root-depth", children: "Root Depth (cm)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "zf-root-depth",
            type: "number",
            min: "1",
            max: "200",
            value: rootDepthCm,
            onChange: (e) => setRootDepthCm(Number.parseInt(e.target.value) || 20),
            "data-ocid": "zone_form.root_depth_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "zf-threshold", children: "Alert Threshold (%)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "zf-threshold",
            type: "number",
            min: "0",
            max: "100",
            value: moistureThreshold,
            onChange: (e) => setMoistureThreshold(Number.parseInt(e.target.value) || 30),
            onBlur: validate,
            "data-ocid": "zone_form.moisture_threshold_input"
          }
        ),
        errors.moistureThreshold && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-destructive",
            "data-ocid": "zone_form.threshold_field_error",
            children: errors.moistureThreshold
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "zf-duration", children: "Default Duration (min)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "zf-duration",
            type: "number",
            min: "1",
            max: "240",
            value: durationMinutes,
            onChange: (e) => setDurationMinutes(Number.parseInt(e.target.value) || 15),
            "data-ocid": "zone_form.duration_input"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onCancel,
          "data-ocid": "zone_form.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: isPending,
          "data-ocid": "zone_form.submit_button",
          children: isPending ? "Saving…" : submitLabel
        }
      )
    ] })
  ] });
}
const TYPE_ICONS = {
  rooftop: "🏙️",
  balcony: "🌿",
  backyard: "🌱",
  community: "👥",
  indoor: "🪴",
  greenhouse: "🏡"
};
function GardenRow({
  garden,
  index,
  expanded,
  onToggle,
  onEdit,
  onDelete,
  onAddZone
}) {
  const { data: zones, isLoading } = useListZones(garden.id);
  const deleteZone = useDeleteZone();
  const updateZone = useUpdateZone();
  const [editZone, setEditZone] = reactExports.useState(null);
  const [deleteZoneTarget, setDeleteZoneTarget] = reactExports.useState(null);
  function handleDeleteZone(zone) {
    setDeleteZoneTarget(zone);
  }
  function confirmDeleteZone() {
    if (!deleteZoneTarget) return;
    deleteZone.mutate(deleteZoneTarget.id, {
      onSuccess: () => {
        ue.success(`Zone "${deleteZoneTarget.name}" deleted.`);
        setDeleteZoneTarget(null);
      },
      onError: () => ue.error("Failed to delete zone.")
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": `gardens.garden_row.${index}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-card shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: onToggle,
          onKeyDown: (e) => e.key === "Enter" && onToggle(),
          className: "flex items-center gap-3 min-w-0 flex-1 text-left",
          "aria-expanded": expanded,
          "data-ocid": `gardens.expand_toggle.${index}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center text-lg shrink-0", children: TYPE_ICONS[garden.gardenType] ?? "🌱" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm truncate", children: garden.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-[10px] capitalize bg-primary/5 border-primary/20 text-primary shrink-0",
                    children: garden.gardenType.replace("_", " ")
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 text-muted-foreground shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground truncate", children: garden.location }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40 mx-1", children: "·" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { className: "h-3 w-3 text-primary shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  (zones == null ? void 0 : zones.length) ?? 0,
                  " zones"
                ] })
              ] })
            ] }),
            expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 text-muted-foreground shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground shrink-0" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "icon",
            className: "h-8 w-8 text-muted-foreground hover:text-foreground",
            onClick: onEdit,
            "data-ocid": `gardens.edit_button.${index}`,
            "aria-label": `Edit ${garden.name}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-3.5 w-3.5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "icon",
            className: "h-8 w-8 text-muted-foreground hover:text-destructive",
            onClick: onDelete,
            "data-ocid": `gardens.delete_button.${index}`,
            "aria-label": `Delete ${garden.name}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
          }
        )
      ] })
    ] }) }) }),
    expanded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 pl-4 border-l-2 border-primary/20 ml-4 space-y-2 pb-2", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1", children: ["a", "b"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-36 rounded-xl" }, k)) }) : (zones == null ? void 0 : zones.length) === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-10 rounded-xl border border-dashed border-border bg-muted/20 text-center",
        "data-ocid": `gardens.zones_empty_state.${index}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sprout, { className: "h-8 w-8 text-muted-foreground/40 mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No zones yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 mb-4", children: "Add your first irrigation zone to this garden." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "gap-1.5",
              onClick: onAddZone,
              "data-ocid": `gardens.add_zone_empty_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
                "Add Zone"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1", children: [
      zones == null ? void 0 : zones.map((zone, zi) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        ZoneCard,
        {
          zone,
          index: zi + 1,
          gardenIndex: index,
          onEdit: () => setEditZone(zone),
          onDelete: () => handleDeleteZone(zone)
        },
        zone.id
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: onAddZone,
          onKeyDown: (e) => e.key === "Enter" && onAddZone(),
          className: "flex flex-col items-center justify-center h-full min-h-[120px] rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 hover:bg-primary/10 hover:border-primary/50 transition-smooth text-primary cursor-pointer",
          "data-ocid": `gardens.add_zone_button.${index}`,
          "aria-label": "Add new zone",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-5 w-5 mb-1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", children: "Add Zone" })
          ]
        }
      )
    ] }) }),
    editZone && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ZoneEditDialog,
      {
        zone: editZone,
        gardenId: garden.id,
        onClose: () => setEditZone(null),
        onSave: (data) => {
          updateZone.mutate(
            { id: editZone.id, ...data },
            {
              onSuccess: () => {
                ue.success(`Zone "${editZone.name}" updated.`);
                setEditZone(null);
              },
              onError: () => ue.error("Failed to update zone.")
            }
          );
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!deleteZoneTarget,
        onOpenChange: (v) => !v && setDeleteZoneTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": `gardens.delete_zone_dialog.${index}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Delete Zone?" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            'This will permanently delete "',
            deleteZoneTarget == null ? void 0 : deleteZoneTarget.name,
            '" and all its schedules and history. This cannot be undone.'
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setDeleteZoneTarget(null),
                "data-ocid": `gardens.delete_zone_cancel_button.${index}`,
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "destructive",
                onClick: confirmDeleteZone,
                disabled: deleteZone.isPending,
                "data-ocid": `gardens.delete_zone_confirm_button.${index}`,
                children: deleteZone.isPending ? "Deleting…" : "Delete Zone"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
function ZoneEditDialog({
  zone,
  gardenId,
  onClose,
  onSave
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "sm:max-w-lg",
      "data-ocid": "gardens.edit_zone_dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Edit Zone" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ZoneForm,
          {
            gardenId,
            initialValues: {
              name: zone.name,
              zoneType: zone.zoneType,
              moistureThreshold: zone.moistureThreshold,
              durationMinutes: zone.durationMinutes,
              plantType: zone.plantType ?? "",
              soilType: zone.soilType ?? "loamy",
              rootDepthCm: zone.rootDepthCm ?? 20
            },
            onSubmit: (data) => onSave(data),
            onCancel: onClose,
            submitLabel: "Save Changes"
          }
        )
      ]
    }
  ) });
}
function GardensPage() {
  const { data: gardens, isLoading } = useListGardens();
  const createGarden = useCreateGarden();
  const updateGarden = useUpdateGarden();
  const deleteGarden = useDeleteGarden();
  const createZone = useCreateZone();
  const [expanded, setExpanded] = reactExports.useState(/* @__PURE__ */ new Set());
  const [createGardenOpen, setCreateGardenOpen] = reactExports.useState(false);
  const [editGarden, setEditGarden] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [addZoneGardenId, setAddZoneGardenId] = reactExports.useState(null);
  function toggleExpanded(id) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  function handleCreateGarden(data) {
    createGarden.mutate(data, {
      onSuccess: (g) => {
        ue.success(`Garden "${g.name}" created!`);
        setCreateGardenOpen(false);
        setExpanded((prev) => /* @__PURE__ */ new Set([...prev, g.id]));
      },
      onError: () => ue.error("Failed to create garden.")
    });
  }
  function handleUpdateGarden(data) {
    if (!editGarden) return;
    updateGarden.mutate(
      { id: editGarden.id, ...data },
      {
        onSuccess: () => {
          ue.success("Garden updated.");
          setEditGarden(null);
        },
        onError: () => ue.error("Failed to update garden.")
      }
    );
  }
  function confirmDelete() {
    if (!deleteTarget) return;
    deleteGarden.mutate(deleteTarget.id, {
      onSuccess: () => {
        ue.success("Garden deleted.");
        setDeleteTarget(null);
      },
      onError: () => ue.error("Failed to delete garden.")
    });
  }
  function handleAddZone(data) {
    createZone.mutate(data, {
      onSuccess: (z) => {
        ue.success(`Zone "${z.name}" added!`);
        setAddZoneGardenId(null);
        if (data.gardenId) {
          setExpanded((prev) => /* @__PURE__ */ new Set([...prev, data.gardenId]));
        }
      },
      onError: () => ue.error("Failed to add zone.")
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 md:p-6 lg:p-8 max-w-5xl mx-auto space-y-4",
      "data-ocid": "gardens.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold", children: "Gardens" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Manage your irrigation gardens and zones." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => setCreateGardenOpen(true),
              className: "gap-2 shrink-0",
              "data-ocid": "gardens.add_garden_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                "Add Garden"
              ]
            }
          )
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-xl" }, k)) }) : (gardens == null ? void 0 : gardens.length) === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "py-20 text-center bg-muted/30 border-dashed",
            "data-ocid": "gardens.empty_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sprout, { className: "h-12 w-12 text-muted-foreground/40 mx-auto mb-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-lg", children: "No gardens yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 mb-6", children: "Create your first garden to start managing irrigation zones." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: () => setCreateGardenOpen(true),
                  className: "gap-2",
                  "data-ocid": "gardens.empty_add_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                    "Add Your First Garden"
                  ]
                }
              )
            ] })
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "gardens.list", children: gardens == null ? void 0 : gardens.map((garden, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          GardenRow,
          {
            garden,
            index: i + 1,
            expanded: expanded.has(garden.id),
            onToggle: () => toggleExpanded(garden.id),
            onEdit: () => setEditGarden(garden),
            onDelete: () => setDeleteTarget(garden),
            onAddZone: () => {
              setAddZoneGardenId(garden.id);
              if (!expanded.has(garden.id)) toggleExpanded(garden.id);
            }
          },
          garden.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Dialog,
          {
            open: createGardenOpen,
            onOpenChange: (v) => !v && setCreateGardenOpen(false),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              DialogContent,
              {
                className: "sm:max-w-md",
                "data-ocid": "gardens.create_dialog",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "New Garden" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    GardenForm,
                    {
                      onSubmit: handleCreateGarden,
                      onCancel: () => setCreateGardenOpen(false),
                      isPending: createGarden.isPending,
                      submitLabel: "Create Garden"
                    }
                  )
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Dialog,
          {
            open: !!editGarden,
            onOpenChange: (v) => !v && setEditGarden(null),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", "data-ocid": "gardens.edit_dialog", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Edit Garden" }) }),
              editGarden && /* @__PURE__ */ jsxRuntimeExports.jsx(
                GardenForm,
                {
                  initialValues: {
                    name: editGarden.name,
                    location: editGarden.location,
                    gardenType: editGarden.gardenType,
                    costPer1000L: editGarden.costPer1000L
                  },
                  onSubmit: handleUpdateGarden,
                  onCancel: () => setEditGarden(null),
                  isPending: updateGarden.isPending,
                  submitLabel: "Save Changes"
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Dialog,
          {
            open: !!deleteTarget,
            onOpenChange: (v) => !v && setDeleteTarget(null),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "gardens.delete_dialog", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Delete Garden?" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                'This will permanently delete "',
                deleteTarget == null ? void 0 : deleteTarget.name,
                '" and all its zones and schedules. This cannot be undone.'
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    onClick: () => setDeleteTarget(null),
                    "data-ocid": "gardens.delete_cancel_button",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "destructive",
                    onClick: confirmDelete,
                    disabled: deleteGarden.isPending,
                    "data-ocid": "gardens.delete_confirm_button",
                    children: deleteGarden.isPending ? "Deleting…" : "Delete Garden"
                  }
                )
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Dialog,
          {
            open: !!addZoneGardenId,
            onOpenChange: (v) => !v && setAddZoneGardenId(null),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              DialogContent,
              {
                className: "sm:max-w-lg",
                "data-ocid": "gardens.add_zone_dialog",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Add Zone" }) }),
                  addZoneGardenId && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ZoneForm,
                    {
                      gardenId: addZoneGardenId,
                      onSubmit: handleAddZone,
                      onCancel: () => setAddZoneGardenId(null),
                      isPending: createZone.isPending,
                      submitLabel: "Add Zone"
                    }
                  )
                ]
              }
            )
          }
        )
      ]
    }
  );
}
export {
  GardensPage as default
};
