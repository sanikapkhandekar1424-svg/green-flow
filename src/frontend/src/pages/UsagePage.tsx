import {
  BarChart3,
  DollarSign,
  Droplets,
  Settings2,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Layout } from "../components/Layout";
import { UsageStackedChart, UsageTrendChart } from "../components/UsageChart";
import { UsageSummaryCard } from "../components/UsageSummaryCard";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Skeleton } from "../components/ui/skeleton";
import {
  useLast30DaysEvents,
  useListGardens,
  useUpdateGarden,
  useZoneUsageSummary,
} from "../hooks/useBackend";
import type { ZoneUsageSummary } from "../types";

// ── Stat tile ─────────────────────────────────────────────────────────────────

function StatTile({
  label,
  value,
  sub,
  icon: Icon,
  ocid,
}: {
  label: string;
  value: string | number;
  sub?: string;
  icon: React.ComponentType<{ className?: string }>;
  ocid: string;
}) {
  return (
    <Card className="bg-card" data-ocid={ocid}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-medium text-muted-foreground">{label}</p>
          <div className="h-7 w-7 rounded-md bg-primary/10 flex items-center justify-center">
            <Icon className="h-3.5 w-3.5 text-primary" />
          </div>
        </div>
        <p className="text-2xl font-display font-bold leading-none">{value}</p>
        {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
      </CardContent>
    </Card>
  );
}

// ── Cost settings panel ───────────────────────────────────────────────────────

function CostSettings({
  gardenId,
  currentRate,
  onClose,
}: {
  gardenId: string;
  currentRate: number;
  onClose: () => void;
}) {
  const [rate, setRate] = useState(currentRate.toString());
  const updateGarden = useUpdateGarden();

  function handleSave() {
    const parsed = Number.parseFloat(rate);
    if (!Number.isNaN(parsed) && parsed >= 0) {
      updateGarden.mutate(
        { id: gardenId, costPer1000L: parsed },
        { onSuccess: onClose },
      );
    }
  }

  return (
    <Card
      className="bg-card border-primary/20"
      data-ocid="usage.settings_panel"
    >
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold flex items-center gap-2">
          <Settings2 className="h-4 w-4 text-primary" />
          Water Cost Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-medium" htmlFor="cost-rate">
            Cost per 1,000 L (€)
          </Label>
          <div className="flex gap-2">
            <Input
              id="cost-rate"
              type="number"
              min="0"
              step="0.01"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="h-8 text-sm"
              data-ocid="usage.cost_rate_input"
            />
            <Button
              size="sm"
              onClick={handleSave}
              disabled={updateGarden.isPending}
              data-ocid="usage.save_cost_button"
            >
              {updateGarden.isPending ? "Saving…" : "Save"}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={onClose}
              data-ocid="usage.cancel_cost_button"
            >
              Cancel
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Used to calculate estimated water costs per zone.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function UsagePage() {
  const { data: gardens } = useListGardens();
  const [selectedGarden, setSelectedGarden] = useState<string>("");
  const [showSettings, setShowSettings] = useState(false);

  // Initialise from live data once loaded
  useEffect(() => {
    if (!selectedGarden && gardens && gardens.length > 0) {
      setSelectedGarden(gardens[0].id);
    }
  }, [gardens, selectedGarden]);

  const { data: usage, isLoading: usageLoading } =
    useZoneUsageSummary(selectedGarden);
  const { data: events, isLoading: eventsLoading } =
    useLast30DaysEvents(selectedGarden);

  const garden = gardens?.find((g) => g.id === selectedGarden);
  const costPer1000L = garden?.costPer1000L ?? 2.5;

  // Recalculate cost using current garden rate
  const usageWithCost: ZoneUsageSummary[] = (usage ?? []).map((u) => ({
    ...u,
    totalCost: (u.totalLiters / 1000) * costPer1000L,
  }));

  const totalLiters = usageWithCost.reduce((s, u) => s + u.totalLiters, 0);
  const totalCost = usageWithCost.reduce((s, u) => s + u.totalCost, 0);
  const totalEvents = usageWithCost.reduce((s, u) => s + u.totalEvents, 0);
  const avgPerDay = totalLiters / 30;

  const maxLiters = Math.max(...usageWithCost.map((u) => u.totalLiters), 1);
  const sortedByUsage = [...usageWithCost].sort(
    (a, b) => b.totalLiters - a.totalLiters,
  );

  const hasData = (usage ?? []).length > 0;
  const hasEvents = (events ?? []).length > 0;

  return (
    <Layout>
      <div
        className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto space-y-6"
        data-ocid="usage.page"
      >
        {/* ── Page header ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold">Water Usage</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              30-day consumption and cost summary across your irrigation zones.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Select
              value={selectedGarden}
              onValueChange={(v) => {
                setSelectedGarden(v);
                setShowSettings(false);
              }}
            >
              <SelectTrigger className="w-48" data-ocid="usage.garden_select">
                <SelectValue placeholder="Select garden…" />
              </SelectTrigger>
              <SelectContent>
                {(gardens ?? []).map((g) => (
                  <SelectItem key={g.id} value={g.id}>
                    {g.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="icon"
              className="h-9 w-9 shrink-0"
              onClick={() => setShowSettings((s) => !s)}
              aria-label="Cost settings"
              data-ocid="usage.settings_toggle"
            >
              <Settings2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* ── Inline settings panel ── */}
        {showSettings && (
          <CostSettings
            gardenId={selectedGarden}
            currentRate={costPer1000L}
            onClose={() => setShowSettings(false)}
          />
        )}

        {/* ── Summary stat tiles ── */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-3"
          data-ocid="usage.stats_section"
        >
          <StatTile
            label="Total Liters (30d)"
            value={`${totalLiters.toFixed(1)} L`}
            sub={`≈ ${avgPerDay.toFixed(1)} L/day`}
            icon={Droplets}
            ocid="usage.total_liters_stat"
          />
          <StatTile
            label="Estimated Cost"
            value={`€${totalCost.toFixed(2)}`}
            sub={`€${costPer1000L.toFixed(2)}/1000L`}
            icon={DollarSign}
            ocid="usage.total_cost_stat"
          />
          <StatTile
            label="Watering Events"
            value={totalEvents}
            sub="completed this month"
            icon={Zap}
            ocid="usage.total_events_stat"
          />
          <StatTile
            label="Active Zones"
            value={usageWithCost.length}
            sub="contributing to usage"
            icon={BarChart3}
            ocid="usage.active_zones_stat"
          />
        </div>

        {/* ── Per-zone cards ── */}
        {usageLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {[1, 2, 3].map((k) => (
              <Skeleton key={k} className="h-36 rounded-xl" />
            ))}
          </div>
        ) : !hasData ? (
          <Card className="bg-muted/30" data-ocid="usage.zones_empty_state">
            <CardContent className="py-12 flex flex-col items-center gap-3 text-center">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Droplets className="h-6 w-6 text-primary" />
              </div>
              <p className="font-medium">No usage data yet</p>
              <p className="text-sm text-muted-foreground max-w-xs">
                Once your zones start watering, monthly consumption and costs
                will show here.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {sortedByUsage.map((u, i) => (
              <UsageSummaryCard
                key={u.zoneId}
                zoneName={u.zoneName}
                totalLiters={u.totalLiters}
                totalEvents={u.totalEvents}
                totalCost={u.totalCost}
                currencySymbol="€"
                rank={i + 1}
                index={i}
              />
            ))}
          </div>
        )}

        {/* ── Charts ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Stacked bar chart */}
          <Card className="lg:col-span-3 bg-card">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-primary" />
                  Daily Usage by Zone
                </CardTitle>
                <Badge
                  variant="outline"
                  className="text-[10px] bg-primary/5 border-primary/20 text-primary"
                >
                  Last 30 days
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              {eventsLoading ? (
                <Skeleton
                  className="h-48 rounded"
                  data-ocid="usage.chart_loading_state"
                />
              ) : (
                <UsageStackedChart
                  events={events ?? []}
                  zones={usageWithCost}
                />
              )}
            </CardContent>
          </Card>

          {/* Zone breakdown bar */}
          <Card className="lg:col-span-2 bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                Zone Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {usageLoading ? (
                [1, 2, 3, 4].map((k) => (
                  <Skeleton key={k} className="h-6 rounded" />
                ))
              ) : !hasData ? (
                <p className="text-sm text-muted-foreground text-center py-6">
                  No data yet.
                </p>
              ) : (
                sortedByUsage.map((u, i) => (
                  <div
                    key={u.zoneId}
                    data-ocid={`usage.zone_breakdown.${i + 1}`}
                    className="space-y-1"
                  >
                    <div className="flex justify-between text-xs">
                      <span className="font-medium truncate max-w-32">
                        {u.zoneName}
                      </span>
                      <span className="text-muted-foreground ml-2 shrink-0">
                        {u.totalLiters.toFixed(1)} L
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full moisture-bar"
                        style={{
                          width: `${(u.totalLiters / maxLiters) * 100}%`,
                          backgroundColor: [
                            "oklch(0.65 0.18 140)",
                            "oklch(0.82 0.17 95)",
                            "oklch(0.6 0.12 210)",
                            "oklch(0.74 0.18 45)",
                            "oklch(0.55 0.22 25)",
                          ][i % 5],
                        }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-muted-foreground px-0.5">
                      <span>{u.totalEvents} events</span>
                      <span className="font-medium">
                        €{u.totalCost.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* ── Trend line ── */}
        <Card className="bg-card" data-ocid="usage.trend_section">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                Usage Trend
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Daily total + 7-day rolling average
              </p>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            {eventsLoading ? (
              <Skeleton
                className="h-40 rounded"
                data-ocid="usage.trend_loading_state"
              />
            ) : !hasEvents ? (
              <div
                className="flex flex-col items-center gap-2 py-8 text-center"
                data-ocid="usage.trend_empty_state"
              >
                <p className="text-sm text-muted-foreground">
                  No watering events yet to display trend data.
                </p>
              </div>
            ) : (
              <UsageTrendChart events={events ?? []} zones={usageWithCost} />
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
