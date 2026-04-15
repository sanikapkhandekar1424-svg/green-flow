import { useEffect, useState } from "react";
import type { CreateGardenInput } from "../types";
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

const GARDEN_TYPES = [
  { value: "rooftop", label: "Rooftop Garden" },
  { value: "balcony", label: "Balcony Garden" },
  { value: "backyard", label: "Backyard Garden" },
  { value: "community", label: "Community Plot" },
  { value: "indoor", label: "Indoor Garden" },
  { value: "greenhouse", label: "Greenhouse" },
];

interface GardenFormProps {
  initialValues?: Partial<CreateGardenInput>;
  onSubmit: (data: CreateGardenInput) => void;
  onCancel: () => void;
  isPending?: boolean;
  submitLabel?: string;
}

export function GardenForm({
  initialValues,
  onSubmit,
  onCancel,
  isPending,
  submitLabel = "Create Garden",
}: GardenFormProps) {
  const [name, setName] = useState(initialValues?.name ?? "");
  const [location, setLocation] = useState(initialValues?.location ?? "");
  const [gardenType, setGardenType] = useState(initialValues?.gardenType ?? "");
  const [costPer1000L, setCostPer1000L] = useState(
    initialValues?.costPer1000L ?? 2.5,
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Sync when initialValues change (edit mode reopens dialog)
  useEffect(() => {
    setName(initialValues?.name ?? "");
    setLocation(initialValues?.location ?? "");
    setGardenType(initialValues?.gardenType ?? "");
    setCostPer1000L(initialValues?.costPer1000L ?? 2.5);
    setErrors({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    initialValues?.name,
    initialValues?.location,
    initialValues?.gardenType,
    initialValues?.costPer1000L,
  ]);

  function validate() {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Garden name is required.";
    if (!location.trim()) errs.location = "Location is required.";
    if (!gardenType) errs.gardenType = "Garden type is required.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: name.trim(),
      location: location.trim(),
      gardenType,
      costPer1000L,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="gf-name">Garden Name *</Label>
        <Input
          id="gf-name"
          placeholder="e.g. Rooftop Herb Garden"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={validate}
          data-ocid="garden_form.name_input"
        />
        {errors.name && (
          <p
            className="text-xs text-destructive"
            data-ocid="garden_form.name_field_error"
          >
            {errors.name}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="gf-location">Location *</Label>
        <Input
          id="gf-location"
          placeholder="e.g. Berlin, Germany"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          onBlur={validate}
          data-ocid="garden_form.location_input"
        />
        {errors.location && (
          <p
            className="text-xs text-destructive"
            data-ocid="garden_form.location_field_error"
          >
            {errors.location}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label>Garden Type *</Label>
        <Select
          value={gardenType}
          onValueChange={(v) => {
            setGardenType(v);
            setErrors((e) => ({ ...e, gardenType: "" }));
          }}
        >
          <SelectTrigger data-ocid="garden_form.type_select">
            <SelectValue placeholder="Select type…" />
          </SelectTrigger>
          <SelectContent>
            {GARDEN_TYPES.map((t) => (
              <SelectItem key={t.value} value={t.value}>
                {t.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.gardenType && (
          <p
            className="text-xs text-destructive"
            data-ocid="garden_form.type_field_error"
          >
            {errors.gardenType}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="gf-cost">Water Cost per 1,000 L (€)</Label>
        <Input
          id="gf-cost"
          type="number"
          step="0.01"
          min="0"
          value={costPer1000L}
          onChange={(e) =>
            setCostPer1000L(Number.parseFloat(e.target.value) || 0)
          }
          data-ocid="garden_form.cost_input"
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          data-ocid="garden_form.cancel_button"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isPending}
          data-ocid="garden_form.submit_button"
        >
          {isPending ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
