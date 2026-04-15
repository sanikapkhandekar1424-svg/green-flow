import { Droplets, TrendingDown, TrendingUp, Zap } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";

interface UsageSummaryCardProps {
  zoneName: string;
  totalLiters: number;
  totalEvents: number;
  totalCost: number;
  currencySymbol?: string;
  rank?: number; // 1 = highest usage
  index: number;
}

const ZONE_COLORS = [
  "bg-chart-1/20 text-chart-1 border-chart-1/30",
  "bg-chart-2/20 text-chart-2 border-chart-2/30",
  "bg-chart-3/20 text-chart-3 border-chart-3/30",
  "bg-chart-4/20 text-chart-4 border-chart-4/30",
  "bg-chart-5/20 text-chart-5 border-chart-5/30",
];

export function UsageSummaryCard({
  zoneName,
  totalLiters,
  totalEvents,
  totalCost,
  currencySymbol = "€",
  rank,
  index,
}: UsageSummaryCardProps) {
  const colorClass = ZONE_COLORS[index % ZONE_COLORS.length];
  const isHighUsage = rank === 1;

  return (
    <Card
      className="bg-card border hover:shadow-subtle transition-smooth"
      data-ocid={`usage.zone_card.${index + 1}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            <div
              className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 border ${colorClass}`}
            >
              <Droplets className="h-4 w-4" />
            </div>
            <span className="font-medium text-sm truncate">{zoneName}</span>
          </div>
          {isHighUsage && (
            <Badge
              variant="outline"
              className="text-[10px] shrink-0 bg-accent/10 border-accent/30 text-accent-foreground"
            >
              Top zone
            </Badge>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-2xl font-display font-bold leading-none">
                {totalLiters.toFixed(1)}
                <span className="text-sm font-body font-normal text-muted-foreground ml-1">
                  L
                </span>
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">this month</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-semibold text-foreground">
                {currencySymbol}
                {totalCost.toFixed(2)}
              </p>
              <p className="text-xs text-muted-foreground">est. cost</p>
            </div>
          </div>

          <div className="flex items-center gap-1 pt-1 border-t border-border">
            <Zap className="h-3 w-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              {totalEvents} watering events
            </span>
            {isHighUsage ? (
              <TrendingUp className="h-3 w-3 text-accent ml-auto" />
            ) : (
              <TrendingDown className="h-3 w-3 text-primary ml-auto" />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
