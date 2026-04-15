import { useEffect, useState } from "react";
import type { CreateZoneInput, ZoneType } from "../types";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const ZONE_TYPES: { value: ZoneType; label: string; icon: string }[] = [
  { value: "container", label: "Container / Pot", icon: "🪴" },
  { value: "raised_bed", label: "Raised Bed", icon: "🌱" },
  { value: "bed", label: "In-Ground Bed", icon: "🌿" },
  { value: "lawn", label: "Lawn", icon: "🌾" },
  { value: "greenhouse", label: "Greenhouse", icon: "🏡" },
];

const SOIL_TYPES = [
  { value: "loamy", label: "Loamy" },
  { value: "clay", label: "Clay" },
  { value: "sandy", label: "Sandy" },
  { value: "silty", label: "Silty" },
  { value: "chalky", label: "Chalky" },
  { value: "peaty", label: "Peaty" },
];

export interface ZoneFormValues {
  name: string;
  zoneType: ZoneType;
  plantType: string;
  soilType: string;
  rootDepthCm: number;
  moistureThreshold: number;
  durationMinutes: number;
}

interface ZoneFormProps {
  gardenId: string;
  initialValues?: Partial<ZoneFormValues>;
  onSubmit: (data: CreateZoneInput) => void;
  onCancel: () => void;
  isPending?: boolean;
  submitLabel?: string;
}

export function ZoneForm({
  gardenId,
  initialValues,
  onSubmit,
  onCancel,
  isPending,
  submitLabel = "Add Zone",
}: ZoneFormProps) {
  const [name, setName] = useState(initialValues?.name ?? "");
  const [zoneType, setZoneType] = useState<ZoneType>(
    initialValues?.zoneType ?? "container",
  );
  const [plantType, setPlantType] = useState(initialValues?.plantType ?? "");
  const [soilType, setSoilType] = useState(initialValues?.soilType ?? "loamy");
  const [rootDepthCm, setRootDepthCm] = useState(
    initialValues?.rootDepthCm ?? 20,
  );
  const [moistureThreshold, setMoistureThreshold] = useState(
    initialValues?.moistureThreshold ?? 30,
  );
  const [durationMinutes, setDurationMinutes] = useState(
    initialValues?.durationMinutes ?? 15,
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setName(initialValues?.name ?? "");
    setZoneType(initialValues?.zoneType ?? "container");
    setPlantType(initialValues?.plantType ?? "");
    setSoilType(initialValues?.soilType ?? "loamy");
    setRootDepthCm(initialValues?.rootDepthCm ?? 20);
    setMoistureThreshold(initialValues?.moistureThreshold ?? 30);
    setDurationMinutes(initialValues?.durationMinutes ?? 15);
    setErrors({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    initialValues?.name,
    initialValues?.zoneType,
    initialValues?.plantType,
    initialValues?.soilType,
    initialValues?.rootDepthCm,
    initialValues?.moistureThreshold,
    initialValues?.durationMinutes,
  ]);

  function validate() {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Zone name is required.";
    if (!plantType.trim()) errs.plantType = "Plant type is required.";
    if (moistureThreshold < 0 || moistureThreshold > 100)
      errs.moistureThreshold = "Must be 0–100%.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      gardenId,
      name: name.trim(),
      zoneType,
      moistureThreshold,
      durationMinutes,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Zone Name - full width */}
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="zf-name">Zone Name *</Label>
          <Input
            id="zf-name"
            placeholder="e.g. Tomato Beds"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={validate}
            data-ocid="zone_form.name_input"
          />
          {errors.name && (
            <p
              className="text-xs text-destructive"
              data-ocid="zone_form.name_field_error"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label>Zone Type</Label>
          <Select
            value={zoneType}
            onValueChange={(v) => setZoneType(v as ZoneType)}
          >
            <SelectTrigger data-ocid="zone_form.zone_type_select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ZONE_TYPES.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {t.icon} {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label>Soil Type</Label>
          <Select value={soilType} onValueChange={setSoilType}>
            <SelectTrigger data-ocid="zone_form.soil_type_select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SOIL_TYPES.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Plant Type - full width */}
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="zf-plant">Plant Type *</Label>
          <Input
            id="zf-plant"
            placeholder="e.g. Tomatoes, Basil, Mixed herbs"
            value={plantType}
            onChange={(e) => setPlantType(e.target.value)}
            onBlur={validate}
            data-ocid="zone_form.plant_type_input"
          />
          {errors.plantType && (
            <p
              className="text-xs text-destructive"
              data-ocid="zone_form.plant_type_field_error"
            >
              {errors.plantType}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="zf-root-depth">Root Depth (cm)</Label>
          <Input
            id="zf-root-depth"
            type="number"
            min="1"
            max="200"
            value={rootDepthCm}
            onChange={(e) =>
              setRootDepthCm(Number.parseInt(e.target.value) || 20)
            }
            data-ocid="zone_form.root_depth_input"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="zf-threshold">Alert Threshold (%)</Label>
          <Input
            id="zf-threshold"
            type="number"
            min="0"
            max="100"
            value={moistureThreshold}
            onChange={(e) =>
              setMoistureThreshold(Number.parseInt(e.target.value) || 30)
            }
            onBlur={validate}
            data-ocid="zone_form.moisture_threshold_input"
          />
          {errors.moistureThreshold && (
            <p
              className="text-xs text-destructive"
              data-ocid="zone_form.threshold_field_error"
            >
              {errors.moistureThreshold}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="zf-duration">Default Duration (min)</Label>
          <Input
            id="zf-duration"
            type="number"
            min="1"
            max="240"
            value={durationMinutes}
            onChange={(e) =>
              setDurationMinutes(Number.parseInt(e.target.value) || 15)
            }
            data-ocid="zone_form.duration_input"
          />
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          data-ocid="zone_form.cancel_button"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isPending}
          data-ocid="zone_form.submit_button"
        >
          {isPending ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
