import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  useCreateSchedule,
  useListZones,
  useUpdateSchedule,
} from "@/hooks/useBackend";
import type {
  CreateScheduleInput,
  Garden,
  Schedule,
  ScheduleFrequency,
} from "@/types";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface ScheduleFormProps {
  open: boolean;
  onClose: () => void;
  gardens: Garden[];
  /** When set, form opens in edit mode */
  editSchedule?: Schedule | null;
}

interface FormState {
  gardenId: string;
  zoneId: string;
  name: string;
  frequency: ScheduleFrequency;
  timeOfDay: string;
  durationMinutes: string;
  weatherSkip: boolean;
}

const EMPTY_FORM: FormState = {
  gardenId: "",
  zoneId: "",
  name: "",
  frequency: "daily",
  timeOfDay: "07:00",
  durationMinutes: "15",
  weatherSkip: false,
};

const FREQUENCY_OPTIONS: { value: ScheduleFrequency; label: string }[] = [
  { value: "daily", label: "Every day" },
  { value: "every_other_day", label: "Every other day" },
  { value: "weekly", label: "Once a week" },
  { value: "custom", label: "Custom days" },
];

export function ScheduleForm({
  open,
  onClose,
  gardens,
  editSchedule,
}: ScheduleFormProps) {
  const isEdit = Boolean(editSchedule);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});

  const { data: zones = [] } = useListZones(form.gardenId || undefined);
  const { mutate: createSchedule, isPending: isCreating } = useCreateSchedule();
  const { mutate: updateSchedule, isPending: isUpdating } = useUpdateSchedule();
  const isPending = isCreating || isUpdating;

  // Populate form when dialog opens or edit target changes
  useEffect(() => {
    if (!open) return;
    if (editSchedule) {
      setForm({
        gardenId: editSchedule.gardenId,
        zoneId: editSchedule.zoneId,
        name: editSchedule.name,
        frequency: editSchedule.frequency,
        timeOfDay: editSchedule.timeOfDay,
        durationMinutes: String(editSchedule.durationMinutes),
        weatherSkip: editSchedule.weatherSkip,
      });
    } else {
      setForm({ ...EMPTY_FORM, gardenId: gardens[0]?.id ?? "" });
    }
    setErrors({});
  }, [open, editSchedule, gardens]);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.gardenId) errs.gardenId = "Select a garden";
    if (!form.zoneId) errs.zoneId = "Select a zone";
    if (!form.timeOfDay) errs.timeOfDay = "Time is required";
    const dur = Number(form.durationMinutes);
    if (!dur || dur < 1 || dur > 240)
      errs.durationMinutes = "Must be 1–240 minutes";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    const input: CreateScheduleInput = {
      gardenId: form.gardenId,
      zoneId: form.zoneId,
      name: form.name.trim(),
      frequency: form.frequency,
      timeOfDay: form.timeOfDay,
      durationMinutes: Number(form.durationMinutes),
      weatherSkip: form.weatherSkip,
    };

    if (isEdit && editSchedule) {
      updateSchedule(
        { id: editSchedule.id, ...input },
        {
          onSuccess: () => {
            toast.success("Schedule updated");
            onClose();
          },
          onError: () => toast.error("Failed to update schedule"),
        },
      );
    } else {
      createSchedule(input, {
        onSuccess: () => {
          toast.success("Schedule created");
          onClose();
        },
        onError: () => toast.error("Failed to create schedule"),
      });
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        data-ocid="schedule_form.dialog"
        className="sm:max-w-[480px]"
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit schedule" : "New schedule"}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update the watering schedule for this zone."
              : "Set up a recurring watering schedule for a zone."}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          {/* Name */}
          <div className="grid gap-1.5">
            <Label htmlFor="schedule-name">Schedule name</Label>
            <Input
              id="schedule-name"
              data-ocid="schedule_form.name.input"
              placeholder="e.g. Morning herbs"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
            />
            {errors.name && (
              <p
                data-ocid="schedule_form.name.field_error"
                className="text-xs text-destructive"
              >
                {errors.name}
              </p>
            )}
          </div>

          {/* Garden */}
          <div className="grid gap-1.5">
            <Label>Garden</Label>
            <Select
              value={form.gardenId}
              onValueChange={(v) => {
                set("gardenId", v);
                set("zoneId", "");
              }}
              disabled={isEdit}
            >
              <SelectTrigger data-ocid="schedule_form.garden.select">
                <SelectValue placeholder="Select garden" />
              </SelectTrigger>
              <SelectContent>
                {gardens.map((g) => (
                  <SelectItem key={g.id} value={g.id}>
                    {g.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.gardenId && (
              <p
                data-ocid="schedule_form.garden.field_error"
                className="text-xs text-destructive"
              >
                {errors.gardenId}
              </p>
            )}
          </div>

          {/* Zone */}
          <div className="grid gap-1.5">
            <Label>Zone</Label>
            <Select
              value={form.zoneId}
              onValueChange={(v) => set("zoneId", v)}
              disabled={isEdit || !form.gardenId}
            >
              <SelectTrigger data-ocid="schedule_form.zone.select">
                <SelectValue
                  placeholder={
                    form.gardenId ? "Select zone" : "Select a garden first"
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {zones.map((z) => (
                  <SelectItem key={z.id} value={z.id}>
                    {z.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.zoneId && (
              <p
                data-ocid="schedule_form.zone.field_error"
                className="text-xs text-destructive"
              >
                {errors.zoneId}
              </p>
            )}
          </div>

          {/* Frequency + Time */}
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label>Frequency</Label>
              <Select
                value={form.frequency}
                onValueChange={(v) => set("frequency", v as ScheduleFrequency)}
              >
                <SelectTrigger data-ocid="schedule_form.frequency.select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FREQUENCY_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="schedule-time">Start time</Label>
              <Input
                id="schedule-time"
                type="time"
                data-ocid="schedule_form.time.input"
                value={form.timeOfDay}
                onChange={(e) => set("timeOfDay", e.target.value)}
              />
              {errors.timeOfDay && (
                <p
                  data-ocid="schedule_form.time.field_error"
                  className="text-xs text-destructive"
                >
                  {errors.timeOfDay}
                </p>
              )}
            </div>
          </div>

          {/* Duration */}
          <div className="grid gap-1.5">
            <Label htmlFor="schedule-duration">Duration (minutes)</Label>
            <Input
              id="schedule-duration"
              type="number"
              min={1}
              max={240}
              data-ocid="schedule_form.duration.input"
              placeholder="15"
              value={form.durationMinutes}
              onChange={(e) => set("durationMinutes", e.target.value)}
            />
            {errors.durationMinutes && (
              <p
                data-ocid="schedule_form.duration.field_error"
                className="text-xs text-destructive"
              >
                {errors.durationMinutes}
              </p>
            )}
          </div>

          {/* Weather skip */}
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-3">
            <div className="space-y-0.5">
              <Label className="text-sm font-medium cursor-pointer">
                Skip on rain days
              </Label>
              <p className="text-xs text-muted-foreground">
                Automatically skip when rain is forecast
              </p>
            </div>
            <Switch
              data-ocid="schedule_form.weather_skip.switch"
              checked={form.weatherSkip}
              onCheckedChange={(v) => set("weatherSkip", v)}
              aria-label="Toggle weather-aware skip"
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            data-ocid="schedule_form.cancel_button"
            variant="outline"
            onClick={onClose}
            disabled={isPending}
          >
            Cancel
          </Button>
          <Button
            data-ocid="schedule_form.submit_button"
            onClick={handleSubmit}
            disabled={isPending}
            className="min-w-24"
          >
            {isPending
              ? "Saving…"
              : isEdit
                ? "Save changes"
                : "Create schedule"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
