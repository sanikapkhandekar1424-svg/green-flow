import {
  ChevronDown,
  ChevronRight,
  Droplets,
  Edit2,
  MapPin,
  Plus,
  Sprout,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { GardenForm } from "../components/GardenForm";
import { ZoneCard } from "../components/ZoneCard";
import { ZoneForm } from "../components/ZoneForm";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Skeleton } from "../components/ui/skeleton";
import {
  useCreateGarden,
  useCreateZone,
  useDeleteGarden,
  useDeleteZone,
  useListGardens,
  useListZones,
  useUpdateGarden,
  useUpdateZone,
} from "../hooks/useBackend";
import type {
  CreateGardenInput,
  CreateZoneInput,
  Garden,
  Zone,
} from "../types";

const TYPE_ICONS: Record<string, string> = {
  rooftop: "🏙️",
  balcony: "🌿",
  backyard: "🌱",
  community: "👥",
  indoor: "🪴",
  greenhouse: "🏡",
};

// ── Garden row with expandable zones ─────────────────────────────────────────

interface GardenRowProps {
  garden: Garden;
  index: number;
  expanded: boolean;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onAddZone: () => void;
}

function GardenRow({
  garden,
  index,
  expanded,
  onToggle,
  onEdit,
  onDelete,
  onAddZone,
}: GardenRowProps) {
  const { data: zones, isLoading } = useListZones(garden.id);
  const deleteZone = useDeleteZone();
  const updateZone = useUpdateZone();
  const [editZone, setEditZone] = useState<Zone | null>(null);
  const [deleteZoneTarget, setDeleteZoneTarget] = useState<Zone | null>(null);

  function handleDeleteZone(zone: Zone) {
    setDeleteZoneTarget(zone);
  }

  function confirmDeleteZone() {
    if (!deleteZoneTarget) return;
    deleteZone.mutate(deleteZoneTarget.id, {
      onSuccess: () => {
        toast.success(`Zone "${deleteZoneTarget.name}" deleted.`);
        setDeleteZoneTarget(null);
      },
      onError: () => toast.error("Failed to delete zone."),
    });
  }

  return (
    <div data-ocid={`gardens.garden_row.${index}`}>
      {/* Garden header bar */}
      <Card className="bg-card shadow-subtle">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggle}
              onKeyDown={(e) => e.key === "Enter" && onToggle()}
              className="flex items-center gap-3 min-w-0 flex-1 text-left"
              aria-expanded={expanded}
              data-ocid={`gardens.expand_toggle.${index}`}
            >
              <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center text-lg shrink-0">
                {TYPE_ICONS[garden.gardenType] ?? "🌱"}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-sm truncate">
                    {garden.name}
                  </h3>
                  <Badge
                    variant="outline"
                    className="text-[10px] capitalize bg-primary/5 border-primary/20 text-primary shrink-0"
                  >
                    {garden.gardenType.replace("_", " ")}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 mt-0.5">
                  <MapPin className="h-3 w-3 text-muted-foreground shrink-0" />
                  <span className="text-xs text-muted-foreground truncate">
                    {garden.location}
                  </span>
                  <span className="text-muted-foreground/40 mx-1">·</span>
                  <Droplets className="h-3 w-3 text-primary shrink-0" />
                  <span className="text-xs text-muted-foreground">
                    {zones?.length ?? 0} zones
                  </span>
                </div>
              </div>
              {expanded ? (
                <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
              ) : (
                <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
              )}
            </button>

            {/* Actions */}
            <div className="flex items-center gap-1 shrink-0">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-foreground"
                onClick={onEdit}
                data-ocid={`gardens.edit_button.${index}`}
                aria-label={`Edit ${garden.name}`}
              >
                <Edit2 className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                onClick={onDelete}
                data-ocid={`gardens.delete_button.${index}`}
                aria-label={`Delete ${garden.name}`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Expanded zones */}
      {expanded && (
        <div className="mt-2 pl-4 border-l-2 border-primary/20 ml-4 space-y-2 pb-2">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
              {["a", "b"].map((k) => (
                <Skeleton key={k} className="h-36 rounded-xl" />
              ))}
            </div>
          ) : zones?.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-10 rounded-xl border border-dashed border-border bg-muted/20 text-center"
              data-ocid={`gardens.zones_empty_state.${index}`}
            >
              <Sprout className="h-8 w-8 text-muted-foreground/40 mb-2" />
              <p className="text-sm font-medium text-foreground">
                No zones yet
              </p>
              <p className="text-xs text-muted-foreground mt-0.5 mb-4">
                Add your first irrigation zone to this garden.
              </p>
              <Button
                size="sm"
                variant="outline"
                className="gap-1.5"
                onClick={onAddZone}
                data-ocid={`gardens.add_zone_empty_button.${index}`}
              >
                <Plus className="h-3.5 w-3.5" />
                Add Zone
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
              {zones?.map((zone, zi) => (
                <ZoneCard
                  key={zone.id}
                  zone={zone}
                  index={zi + 1}
                  gardenIndex={index}
                  onEdit={() => setEditZone(zone)}
                  onDelete={() => handleDeleteZone(zone)}
                />
              ))}
              <button
                type="button"
                onClick={onAddZone}
                onKeyDown={(e) => e.key === "Enter" && onAddZone()}
                className="flex flex-col items-center justify-center h-full min-h-[120px] rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 hover:bg-primary/10 hover:border-primary/50 transition-smooth text-primary cursor-pointer"
                data-ocid={`gardens.add_zone_button.${index}`}
                aria-label="Add new zone"
              >
                <Plus className="h-5 w-5 mb-1" />
                <span className="text-xs font-medium">Add Zone</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Edit zone dialog */}
      {editZone && (
        <ZoneEditDialog
          zone={editZone}
          gardenId={garden.id}
          onClose={() => setEditZone(null)}
          onSave={(data) => {
            updateZone.mutate(
              { id: editZone.id, ...data },
              {
                onSuccess: () => {
                  toast.success(`Zone "${editZone.name}" updated.`);
                  setEditZone(null);
                },
                onError: () => toast.error("Failed to update zone."),
              },
            );
          }}
        />
      )}

      {/* Delete zone confirmation */}
      <Dialog
        open={!!deleteZoneTarget}
        onOpenChange={(v) => !v && setDeleteZoneTarget(null)}
      >
        <DialogContent data-ocid={`gardens.delete_zone_dialog.${index}`}>
          <DialogHeader>
            <DialogTitle>Delete Zone?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            This will permanently delete "{deleteZoneTarget?.name}" and all its
            schedules and history. This cannot be undone.
          </p>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setDeleteZoneTarget(null)}
              data-ocid={`gardens.delete_zone_cancel_button.${index}`}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDeleteZone}
              disabled={deleteZone.isPending}
              data-ocid={`gardens.delete_zone_confirm_button.${index}`}
            >
              {deleteZone.isPending ? "Deleting…" : "Delete Zone"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ── Zone edit dialog wrapper ──────────────────────────────────────────────────

function ZoneEditDialog({
  zone,
  gardenId,
  onClose,
  onSave,
}: {
  zone: Zone;
  gardenId: string;
  onClose: () => void;
  onSave: (data: Omit<CreateZoneInput, "gardenId">) => void;
}) {
  return (
    <Dialog open onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="sm:max-w-lg"
        data-ocid="gardens.edit_zone_dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display">Edit Zone</DialogTitle>
        </DialogHeader>
        <ZoneForm
          gardenId={gardenId}
          initialValues={{
            name: zone.name,
            zoneType: zone.zoneType,
            moistureThreshold: zone.moistureThreshold,
            durationMinutes: zone.durationMinutes,
            plantType: (zone as Zone & { plantType?: string }).plantType ?? "",
            soilType:
              (zone as Zone & { soilType?: string }).soilType ?? "loamy",
            rootDepthCm:
              (zone as Zone & { rootDepthCm?: number }).rootDepthCm ?? 20,
          }}
          onSubmit={(data) => onSave(data)}
          onCancel={onClose}
          submitLabel="Save Changes"
        />
      </DialogContent>
    </Dialog>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function GardensPage() {
  const { data: gardens, isLoading } = useListGardens();
  const createGarden = useCreateGarden();
  const updateGarden = useUpdateGarden();
  const deleteGarden = useDeleteGarden();
  const createZone = useCreateZone();

  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [createGardenOpen, setCreateGardenOpen] = useState(false);
  const [editGarden, setEditGarden] = useState<Garden | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Garden | null>(null);
  const [addZoneGardenId, setAddZoneGardenId] = useState<string | null>(null);

  function toggleExpanded(id: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleCreateGarden(data: CreateGardenInput) {
    createGarden.mutate(data, {
      onSuccess: (g) => {
        toast.success(`Garden "${g.name}" created!`);
        setCreateGardenOpen(false);
        setExpanded((prev) => new Set([...prev, g.id]));
      },
      onError: () => toast.error("Failed to create garden."),
    });
  }

  function handleUpdateGarden(data: CreateGardenInput) {
    if (!editGarden) return;
    updateGarden.mutate(
      { id: editGarden.id, ...data },
      {
        onSuccess: () => {
          toast.success("Garden updated.");
          setEditGarden(null);
        },
        onError: () => toast.error("Failed to update garden."),
      },
    );
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    deleteGarden.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast.success("Garden deleted.");
        setDeleteTarget(null);
      },
      onError: () => toast.error("Failed to delete garden."),
    });
  }

  function handleAddZone(data: CreateZoneInput) {
    createZone.mutate(data, {
      onSuccess: (z) => {
        toast.success(`Zone "${z.name}" added!`);
        setAddZoneGardenId(null);
        if (data.gardenId) {
          setExpanded((prev) => new Set([...prev, data.gardenId]));
        }
      },
      onError: () => toast.error("Failed to add zone."),
    });
  }

  return (
    <div
      className="p-4 md:p-6 lg:p-8 max-w-5xl mx-auto space-y-4"
      data-ocid="gardens.page"
    >
      {/* Page header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Gardens</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage your irrigation gardens and zones.
          </p>
        </div>
        <Button
          onClick={() => setCreateGardenOpen(true)}
          className="gap-2 shrink-0"
          data-ocid="gardens.add_garden_button"
        >
          <Plus className="h-4 w-4" />
          Add Garden
        </Button>
      </div>

      {/* Garden list */}
      {isLoading ? (
        <div className="space-y-3">
          {["a", "b", "c"].map((k) => (
            <Skeleton key={k} className="h-16 rounded-xl" />
          ))}
        </div>
      ) : gardens?.length === 0 ? (
        <Card
          className="py-20 text-center bg-muted/30 border-dashed"
          data-ocid="gardens.empty_state"
        >
          <CardContent>
            <Sprout className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
            <p className="font-semibold text-foreground text-lg">
              No gardens yet
            </p>
            <p className="text-sm text-muted-foreground mt-1 mb-6">
              Create your first garden to start managing irrigation zones.
            </p>
            <Button
              onClick={() => setCreateGardenOpen(true)}
              className="gap-2"
              data-ocid="gardens.empty_add_button"
            >
              <Plus className="h-4 w-4" />
              Add Your First Garden
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3" data-ocid="gardens.list">
          {gardens?.map((garden, i) => (
            <GardenRow
              key={garden.id}
              garden={garden}
              index={i + 1}
              expanded={expanded.has(garden.id)}
              onToggle={() => toggleExpanded(garden.id)}
              onEdit={() => setEditGarden(garden)}
              onDelete={() => setDeleteTarget(garden)}
              onAddZone={() => {
                setAddZoneGardenId(garden.id);
                if (!expanded.has(garden.id)) toggleExpanded(garden.id);
              }}
            />
          ))}
        </div>
      )}

      {/* Create garden dialog */}
      <Dialog
        open={createGardenOpen}
        onOpenChange={(v) => !v && setCreateGardenOpen(false)}
      >
        <DialogContent
          className="sm:max-w-md"
          data-ocid="gardens.create_dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">New Garden</DialogTitle>
          </DialogHeader>
          <GardenForm
            onSubmit={handleCreateGarden}
            onCancel={() => setCreateGardenOpen(false)}
            isPending={createGarden.isPending}
            submitLabel="Create Garden"
          />
        </DialogContent>
      </Dialog>

      {/* Edit garden dialog */}
      <Dialog
        open={!!editGarden}
        onOpenChange={(v) => !v && setEditGarden(null)}
      >
        <DialogContent className="sm:max-w-md" data-ocid="gardens.edit_dialog">
          <DialogHeader>
            <DialogTitle className="font-display">Edit Garden</DialogTitle>
          </DialogHeader>
          {editGarden && (
            <GardenForm
              initialValues={{
                name: editGarden.name,
                location: editGarden.location,
                gardenType: editGarden.gardenType,
                costPer1000L: editGarden.costPer1000L,
              }}
              onSubmit={handleUpdateGarden}
              onCancel={() => setEditGarden(null)}
              isPending={updateGarden.isPending}
              submitLabel="Save Changes"
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete garden confirmation */}
      <Dialog
        open={!!deleteTarget}
        onOpenChange={(v) => !v && setDeleteTarget(null)}
      >
        <DialogContent data-ocid="gardens.delete_dialog">
          <DialogHeader>
            <DialogTitle>Delete Garden?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            This will permanently delete "{deleteTarget?.name}" and all its
            zones and schedules. This cannot be undone.
          </p>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              data-ocid="gardens.delete_cancel_button"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDelete}
              disabled={deleteGarden.isPending}
              data-ocid="gardens.delete_confirm_button"
            >
              {deleteGarden.isPending ? "Deleting…" : "Delete Garden"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add zone dialog */}
      <Dialog
        open={!!addZoneGardenId}
        onOpenChange={(v) => !v && setAddZoneGardenId(null)}
      >
        <DialogContent
          className="sm:max-w-lg"
          data-ocid="gardens.add_zone_dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">Add Zone</DialogTitle>
          </DialogHeader>
          {addZoneGardenId && (
            <ZoneForm
              gardenId={addZoneGardenId}
              onSubmit={handleAddZone}
              onCancel={() => setAddZoneGardenId(null)}
              isPending={createZone.isPending}
              submitLabel="Add Zone"
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
