import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useDeleteSchedule, useUpdateSchedule } from "@/hooks/useBackend";
import type { Schedule } from "@/types";
import { Clock, CloudRain, Edit2, Timer, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface ScheduleCardProps {
  schedule: Schedule;
  index: number;
  onEdit: (schedule: Schedule) => void;
}

function frequencyLabel(freq: Schedule["frequency"]): string {
  switch (freq) {
    case "daily":
      return "Every day";
    case "every_other_day":
      return "Every other day";
    case "weekly":
      return "Once a week";
    case "custom":
      return "Custom days";
  }
}

function nextRunLabel(schedule: Schedule): string {
  const [hours, minutes] = schedule.timeOfDay.split(":").map(Number);
  const now = new Date();
  const next = new Date();
  next.setHours(hours, minutes, 0, 0);
  if (next <= now) next.setDate(next.getDate() + 1);
  const diff = next.getTime() - now.getTime();
  const hDiff = Math.floor(diff / 3_600_000);
  const mDiff = Math.floor((diff % 3_600_000) / 60_000);
  if (hDiff === 0) return `in ${mDiff}m`;
  if (hDiff < 24) return `in ${hDiff}h ${mDiff}m`;
  return `tomorrow at ${schedule.timeOfDay}`;
}

export function ScheduleCard({ schedule, index, onEdit }: ScheduleCardProps) {
  const { mutate: deleteSchedule, isPending: isDeleting } = useDeleteSchedule();
  const { mutate: updateSchedule } = useUpdateSchedule();

  function handleToggle(enabled: boolean) {
    updateSchedule(
      { id: schedule.id, enabled },
      {
        onSuccess: () =>
          toast.success(enabled ? "Schedule activated" : "Schedule paused"),
        onError: () => toast.error("Failed to update schedule"),
      },
    );
  }

  function handleDelete() {
    deleteSchedule(schedule.id, {
      onSuccess: () => toast.success("Schedule deleted"),
      onError: () => toast.error("Failed to delete schedule"),
    });
  }

  return (
    <Card
      data-ocid={`schedule.item.${index}`}
      className={`transition-all duration-200 hover:shadow-md ${
        schedule.enabled ? "border-border" : "border-border/50 opacity-60"
      }`}
    >
      <CardContent className="p-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-foreground truncate leading-tight">
              {schedule.name}
            </h4>
            <p className="text-sm text-muted-foreground mt-0.5 flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 shrink-0" />
              {schedule.timeOfDay} · {frequencyLabel(schedule.frequency)}
            </p>
          </div>

          <Switch
            data-ocid={`schedule.toggle.${index}`}
            checked={schedule.enabled}
            onCheckedChange={handleToggle}
            aria-label={
              schedule.enabled ? "Deactivate schedule" : "Activate schedule"
            }
          />
        </div>

        {/* Meta badges */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          <Badge variant="secondary" className="gap-1 text-xs font-normal">
            <Timer className="h-3 w-3" />
            {schedule.durationMinutes} min
          </Badge>

          {schedule.weatherSkip && (
            <Badge
              data-ocid={`schedule.weather_badge.${index}`}
              className="gap-1 text-xs font-normal bg-accent/20 text-accent-foreground border-accent/30"
            >
              <CloudRain className="h-3 w-3" />
              Weather-aware
            </Badge>
          )}

          {schedule.enabled && (
            <Badge
              variant="outline"
              className="text-xs font-normal text-muted-foreground"
            >
              Next: {nextRunLabel(schedule)}
            </Badge>
          )}
        </div>

        {/* Action row */}
        <div className="flex items-center justify-end gap-2 pt-2 border-t border-border/50">
          <Button
            data-ocid={`schedule.edit_button.${index}`}
            variant="ghost"
            size="sm"
            className="h-8 px-2 gap-1.5 text-muted-foreground hover:text-foreground"
            onClick={() => onEdit(schedule)}
          >
            <Edit2 className="h-3.5 w-3.5" />
            Edit
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                data-ocid={`schedule.delete_button.${index}`}
                variant="ghost"
                size="sm"
                className="h-8 px-2 gap-1.5 text-destructive/70 hover:text-destructive hover:bg-destructive/10"
                disabled={isDeleting}
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent data-ocid="schedule.dialog">
              <AlertDialogHeader>
                <AlertDialogTitle>Delete schedule?</AlertDialogTitle>
                <AlertDialogDescription>
                  "<strong>{schedule.name}</strong>" will be permanently
                  removed. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel data-ocid="schedule.cancel_button">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  data-ocid="schedule.confirm_button"
                  onClick={handleDelete}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  );
}
