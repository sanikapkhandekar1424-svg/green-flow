import { DollarSign, Droplets, Leaf, MapPin } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../hooks/useAuth";
import { useUpsertProfile, useUserProfile } from "../hooks/useBackend";
import type { OnboardingInput } from "../types";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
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

export function Onboarding({
  forceOpen,
  onClose,
}: {
  forceOpen?: boolean;
  onClose?: () => void;
}) {
  const { isAuthenticated } = useAuth();
  const { data: profile, isLoading } = useUserProfile();
  const upsertProfile = useUpsertProfile();

  const [form, setForm] = useState<OnboardingInput>({
    displayName: "",
    location: "",
    gardenType: "",
    costPer1000L: 2.5,
  });

  const isOpen =
    forceOpen ||
    (isAuthenticated && !isLoading && !profile?.onboardingComplete);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.displayName || !form.location || !form.gardenType) {
      toast.error("Please fill in all required fields.");
      return;
    }
    upsertProfile.mutate(form, {
      onSuccess: () => {
        toast.success(
          forceOpen
            ? "Profile updated successfully."
            : "Welcome to Green Flow! Your profile is set up.",
        );
        onClose?.();
      },
      onError: () => toast.error("Failed to save profile. Please try again."),
    });
  }

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose?.();
      }}
    >
      <DialogContent
        className="sm:max-w-md"
        onPointerDownOutside={(e) => {
          if (!forceOpen) e.preventDefault();
        }}
        onEscapeKeyDown={(e) => {
          if (!forceOpen) e.preventDefault();
        }}
        data-ocid="onboarding.dialog"
      >
        {/* Header */}
        <div className="flex flex-col items-center gap-3 pb-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <Droplets className="h-7 w-7 text-primary" strokeWidth={2} />
          </div>
          <DialogHeader className="text-center space-y-1">
            <DialogTitle className="font-display text-2xl">
              Welcome to Green Flow
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Let's set up your irrigation profile so we can personalise your
              experience.
            </DialogDescription>
          </DialogHeader>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          {/* Name */}
          <div className="space-y-1.5">
            <Label htmlFor="ob-name" className="flex items-center gap-1.5">
              <Leaf className="h-3.5 w-3.5 text-primary" />
              Your Name
            </Label>
            <Input
              id="ob-name"
              placeholder="e.g. Alex Chen"
              value={form.displayName}
              onChange={(e) =>
                setForm((f) => ({ ...f, displayName: e.target.value }))
              }
              data-ocid="onboarding.name_input"
            />
          </div>

          {/* Location */}
          <div className="space-y-1.5">
            <Label htmlFor="ob-location" className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              Garden Location
            </Label>
            <Input
              id="ob-location"
              placeholder="e.g. Berlin, Germany"
              value={form.location}
              onChange={(e) =>
                setForm((f) => ({ ...f, location: e.target.value }))
              }
              data-ocid="onboarding.location_input"
            />
          </div>

          {/* Garden type */}
          <div className="space-y-1.5">
            <Label className="flex items-center gap-1.5">
              <Leaf className="h-3.5 w-3.5 text-primary" />
              Garden Type
            </Label>
            <Select
              value={form.gardenType}
              onValueChange={(v) => setForm((f) => ({ ...f, gardenType: v }))}
            >
              <SelectTrigger data-ocid="onboarding.garden_type_select">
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
          </div>

          {/* Cost */}
          <div className="space-y-1.5">
            <Label htmlFor="ob-cost" className="flex items-center gap-1.5">
              <DollarSign className="h-3.5 w-3.5 text-primary" />
              Water Cost (per 1,000 L)
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                €
              </span>
              <Input
                id="ob-cost"
                type="number"
                step="0.01"
                min="0"
                placeholder="2.50"
                value={form.costPer1000L}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    costPer1000L: Number.parseFloat(e.target.value) || 0,
                  }))
                }
                className="pl-7"
                data-ocid="onboarding.cost_input"
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full mt-2"
            disabled={upsertProfile.isPending}
            data-ocid="onboarding.submit_button"
          >
            {upsertProfile.isPending ? "Setting up…" : "Get Started"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
