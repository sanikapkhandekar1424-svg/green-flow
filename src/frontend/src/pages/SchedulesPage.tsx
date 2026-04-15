import { Layout } from "@/components/Layout";
import { ScheduleCard } from "@/components/ScheduleCard";
import { ScheduleForm } from "@/components/ScheduleForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useListGardens,
  useListSchedules,
  useListZones,
} from "@/hooks/useBackend";
import type { Garden, Schedule, Zone } from "@/types";
import { CalendarClock, Plus } from "lucide-react";
import { useState } from "react";

export default function SchedulesPage() {
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Schedule | null>(null);

  const { data: gardens = [], isLoading: gardensLoading } = useListGardens();
  const { data: allSchedules = [], isLoading: schedulesLoading } =
    useListSchedules();
  const { data: allZones = [] } = useListZones();

  const isLoading = gardensLoading || schedulesLoading;

  function openCreate() {
    setEditTarget(null);
    setFormOpen(true);
  }

  function openEdit(schedule: Schedule) {
    setEditTarget(schedule);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditTarget(null);
  }

  // Group schedules by garden → zone, with running card index for data-ocid
  let cardIndex = 0;

  const gardenGroups = gardens
    .map((garden) => {
      const gardenSchedules = allSchedules.filter(
        (s) => s.gardenId === garden.id,
      );
      const gardenZones = allZones.filter((z) => z.gardenId === garden.id);
      const zoneGroups = gardenZones
        .map((zone) => ({
          zone,
          schedules: gardenSchedules.filter((s) => s.zoneId === zone.id),
        }))
        .filter((zg) => zg.schedules.length > 0);
      return { garden, zoneGroups, count: gardenSchedules.length };
    })
    .filter((gg) => gg.count > 0);

  return (
    <Layout>
      <div
        className="p-4 md:p-6 lg:p-8 max-w-5xl mx-auto space-y-8"
        data-ocid="schedules.page"
      >
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground tracking-tight">
              Watering Schedules
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage automated irrigation schedules across all your gardens and
              zones.
            </p>
          </div>
          <Button
            data-ocid="schedules.add_button"
            onClick={openCreate}
            className="gap-2 shrink-0"
          >
            <Plus className="h-4 w-4" />
            Add schedule
          </Button>
        </div>

        {/* Loading skeleton */}
        {isLoading && (
          <div data-ocid="schedules.loading_state" className="space-y-6">
            {[1, 2].map((i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-6 w-48" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[1, 2, 3].map((j) => (
                    <Skeleton key={j} className="h-40 rounded-xl" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && allSchedules.length === 0 && (
          <div
            data-ocid="schedules.empty_state"
            className="flex flex-col items-center justify-center py-20 px-4 text-center rounded-2xl border border-dashed border-border bg-muted/20"
          >
            <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <CalendarClock className="h-7 w-7 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground text-lg mb-1">
              No schedules yet
            </h3>
            <p className="text-muted-foreground text-sm max-w-sm mb-6">
              Set up automated watering schedules to keep your plants healthy
              without daily effort.
            </p>
            <Button
              data-ocid="schedules.empty_add_button"
              onClick={openCreate}
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              Create your first schedule
            </Button>
          </div>
        )}

        {/* Grouped schedules */}
        {!isLoading && gardenGroups.length > 0 && (
          <div className="space-y-10">
            {gardenGroups.map(({ garden, zoneGroups, count }) => (
              <GardenSection
                key={garden.id}
                garden={garden}
                count={count}
                zoneGroups={zoneGroups}
                getNextIndex={() => ++cardIndex}
                onEdit={openEdit}
              />
            ))}
          </div>
        )}
      </div>

      <ScheduleForm
        open={formOpen}
        onClose={closeForm}
        gardens={gardens}
        editSchedule={editTarget}
      />
    </Layout>
  );
}

// ── Sub-component: GardenSection ──────────────────────────────────────────────

interface ZoneGroup {
  zone: Zone;
  schedules: Schedule[];
}

interface GardenSectionProps {
  garden: Garden;
  count: number;
  zoneGroups: ZoneGroup[];
  getNextIndex: () => number;
  onEdit: (schedule: Schedule) => void;
}

function GardenSection({
  garden,
  count,
  zoneGroups,
  getNextIndex,
  onEdit,
}: GardenSectionProps) {
  return (
    <section aria-label={garden.name}>
      {/* Garden heading */}
      <div className="flex items-center gap-3 mb-5">
        <div className="h-9 w-9 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
          <span className="text-lg">🌿</span>
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-base font-semibold text-foreground truncate leading-tight">
            {garden.name}
          </h2>
          <p className="text-xs text-muted-foreground">{garden.location}</p>
        </div>
        <Badge variant="secondary" className="text-xs shrink-0">
          {count} {count === 1 ? "schedule" : "schedules"}
        </Badge>
      </div>

      {/* Zones within garden */}
      <div className="space-y-6 pl-12">
        {zoneGroups.map(({ zone, schedules }) => (
          <div key={zone.id}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {zone.name}
              </span>
              <span className="h-px flex-1 bg-border/60" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {schedules.map((schedule) => (
                <ScheduleCard
                  key={schedule.id}
                  schedule={schedule}
                  index={getNextIndex()}
                  onEdit={onEdit}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
