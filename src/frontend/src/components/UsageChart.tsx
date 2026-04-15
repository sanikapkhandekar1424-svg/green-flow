import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { WateringEvent, ZoneUsageSummary } from "../types";

// ── Palette (matches design tokens via explicit hsl-like values safe for Recharts) ──
const ZONE_PALETTE = [
  "oklch(0.65 0.18 140)", // chart-1 green
  "oklch(0.82 0.17 95)", // chart-2 amber
  "oklch(0.6 0.12 210)", // chart-3 blue-green
  "oklch(0.74 0.18 45)", // chart-4 warm amber
  "oklch(0.55 0.22 25)", // chart-5 rust
];

interface DailyPoint {
  day: string;
  total: number;
  [zoneId: string]: string | number;
}

function buildDailyData(
  events: WateringEvent[],
  zones: ZoneUsageSummary[],
): DailyPoint[] {
  const nowMs = Date.now();
  const zoneIds = zones.map((z) => z.zoneId);

  return Array.from({ length: 30 }, (_, i) => {
    const dayLabel = `${i + 1}`;
    const daysAgoTarget = 29 - i;
    const dayStart = nowMs - (daysAgoTarget + 1) * 86_400_000;
    const dayEnd = nowMs - daysAgoTarget * 86_400_000;

    const point: DailyPoint = { day: dayLabel, total: 0 };
    for (const zId of zoneIds) {
      point[zId] = 0;
    }

    for (const ev of events) {
      const evMs = Number(ev.startedAt / 1_000_000n);
      if (evMs >= dayStart && evMs < dayEnd && !ev.skipped) {
        const val = (point[ev.zoneId] as number) || 0;
        point[ev.zoneId] = val + ev.litersUsed;
        point.total += ev.litersUsed;
      }
    }

    for (const zId of zoneIds) {
      point[zId] = Math.round((point[zId] as number) * 10) / 10;
    }
    point.total = Math.round(point.total * 10) / 10;

    return point;
  });
}

interface UsageStackedChartProps {
  events: WateringEvent[];
  zones: ZoneUsageSummary[];
}

export function UsageStackedChart({ events, zones }: UsageStackedChartProps) {
  const data = buildDailyData(events, zones);
  const hasData = data.some((d) => d.total > 0);

  if (!hasData) {
    return (
      <div
        className="flex flex-col items-center justify-center h-48 text-center gap-2"
        data-ocid="usage.chart_empty_state"
      >
        <p className="text-sm font-medium text-muted-foreground">
          No watering data in the last 30 days
        </p>
        <p className="text-xs text-muted-foreground">
          Watering events will appear here once scheduled irrigation runs.
        </p>
      </div>
    );
  }

  // Only show every 5th label
  const tickFormatter = (val: string) => {
    const n = Number(val);
    return n === 1 || n % 5 === 0 ? val : "";
  };

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart
        data={data}
        margin={{ top: 4, right: 8, left: -16, bottom: 0 }}
        barCategoryGap="20%"
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="oklch(0.9 0.01 150)"
          vertical={false}
        />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 10, fill: "oklch(0.5 0 0)" }}
          tickFormatter={tickFormatter}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 10, fill: "oklch(0.5 0 0)" }}
          unit=" L"
          width={40}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "oklch(1.0 0 0)",
            border: "1px solid oklch(0.9 0.01 150)",
            borderRadius: "8px",
            fontSize: 12,
          }}
          formatter={(value: number, name: string) => [
            `${value.toFixed(1)} L`,
            zones.find((z) => z.zoneId === name)?.zoneName ?? name,
          ]}
        />
        <Legend
          iconType="circle"
          iconSize={8}
          wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
          formatter={(value) =>
            zones.find((z) => z.zoneId === value)?.zoneName ?? value
          }
        />
        {zones.map((z, i) => (
          <Bar
            key={z.zoneId}
            dataKey={z.zoneId}
            stackId="usage"
            fill={ZONE_PALETTE[i % ZONE_PALETTE.length]}
            radius={i === zones.length - 1 ? [3, 3, 0, 0] : [0, 0, 0, 0]}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

interface UsageTrendChartProps {
  events: WateringEvent[];
  zones: ZoneUsageSummary[];
}

export function UsageTrendChart({ events, zones }: UsageTrendChartProps) {
  const data = buildDailyData(events, zones);

  // 7-day rolling average for smoother trend
  const smoothed = data.map((d, i) => {
    const window = data.slice(Math.max(0, i - 3), i + 4);
    const avg = window.reduce((s, w) => s + w.total, 0) / window.length;
    return { ...d, trend: Math.round(avg * 10) / 10 };
  });

  return (
    <ResponsiveContainer width="100%" height={160}>
      <LineChart
        data={smoothed}
        margin={{ top: 4, right: 8, left: -16, bottom: 0 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="oklch(0.9 0.01 150)"
          vertical={false}
        />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 10, fill: "oklch(0.5 0 0)" }}
          tickFormatter={(v: string) => {
            const n = Number(v);
            return n === 1 || n % 10 === 0 ? v : "";
          }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 10, fill: "oklch(0.5 0 0)" }}
          unit=" L"
          width={40}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "oklch(1.0 0 0)",
            border: "1px solid oklch(0.9 0.01 150)",
            borderRadius: "8px",
            fontSize: 12,
          }}
          formatter={(v: number) => [`${v.toFixed(1)} L`, "Daily total"]}
        />
        <Line
          type="monotone"
          dataKey="total"
          stroke="oklch(0.38 0.12 150)"
          strokeWidth={2}
          dot={false}
          name="Daily total"
        />
        <Line
          type="monotone"
          dataKey="trend"
          stroke="oklch(0.74 0.18 45)"
          strokeWidth={1.5}
          strokeDasharray="4 3"
          dot={false}
          name="7d average"
        />
        <Legend
          iconType="circle"
          iconSize={8}
          wrapperStyle={{ fontSize: 11, paddingTop: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
