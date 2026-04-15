import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  Alert,
  CreateGardenInput,
  CreateScheduleInput,
  CreateZoneInput,
  Garden,
  OnboardingInput,
  Schedule,
  UserProfile,
  WateringEvent,
  WeatherData,
  Zone,
  ZoneUsageSummary,
} from "../types";

// ── Helpers ────────────────────────────────────────────────────────────────────

function bigintNow(): bigint {
  return BigInt(Date.now()) * 1_000_000n; // nanoseconds
}

function makeId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

// ── Local mock data for UI development (backend stub is empty) ────────────────
// These serve as initial sample content and will be replaced once real backend methods exist.

const MOCK_GARDENS: Garden[] = [
  {
    id: "garden-1",
    name: "Rooftop Herb Garden",
    location: "Berlin, Germany",
    gardenType: "rooftop",
    costPer1000L: 2.5,
    createdAt: bigintNow(),
    updatedAt: bigintNow(),
    ownerId: "default",
  },
  {
    id: "garden-2",
    name: "Balcony Vegetables",
    location: "Berlin, Germany",
    gardenType: "balcony",
    costPer1000L: 2.5,
    createdAt: bigintNow(),
    updatedAt: bigintNow(),
    ownerId: "default",
  },
];

const MOCK_ZONES: Zone[] = [
  {
    id: "z1",
    gardenId: "garden-1",
    name: "Basil & Mint",
    zoneType: "container",
    status: "active",
    soilMoisture: 72,
    moistureThreshold: 30,
    lastWatered: bigintNow() - 86_400_000_000_000n,
    nextScheduled: bigintNow() + 28_800_000_000_000n,
    isWatering: false,
    durationMinutes: 15,
    totalLiters: 42,
  },
  {
    id: "z2",
    gardenId: "garden-1",
    name: "Tomatoes",
    zoneType: "raised_bed",
    status: "warning",
    soilMoisture: 22,
    moistureThreshold: 30,
    lastWatered: bigintNow() - 172_800_000_000_000n,
    nextScheduled: bigintNow() + 3_600_000_000_000n,
    isWatering: false,
    durationMinutes: 20,
    totalLiters: 88,
  },
  {
    id: "z3",
    gardenId: "garden-1",
    name: "Lettuce Row",
    zoneType: "bed",
    status: "watering",
    soilMoisture: 58,
    moistureThreshold: 35,
    lastWatered: bigintNow(),
    nextScheduled: bigintNow() + 86_400_000_000_000n,
    isWatering: true,
    durationMinutes: 10,
    totalLiters: 31,
  },
  {
    id: "z4",
    gardenId: "garden-2",
    name: "Peppers",
    zoneType: "container",
    status: "active",
    soilMoisture: 65,
    moistureThreshold: 30,
    lastWatered: bigintNow() - 43_200_000_000_000n,
    nextScheduled: bigintNow() + 43_200_000_000_000n,
    isWatering: false,
    durationMinutes: 12,
    totalLiters: 19,
  },
  {
    id: "z5",
    gardenId: "garden-2",
    name: "Strawberries",
    zoneType: "raised_bed",
    status: "active",
    soilMoisture: 80,
    moistureThreshold: 40,
    lastWatered: bigintNow() - 21_600_000_000_000n,
    nextScheduled: bigintNow() + 64_800_000_000_000n,
    isWatering: false,
    durationMinutes: 18,
    totalLiters: 55,
  },
];

const MOCK_SCHEDULES: Schedule[] = [
  {
    id: "s1",
    zoneId: "z1",
    gardenId: "garden-1",
    name: "Morning Herbs",
    frequency: "daily",
    timeOfDay: "07:00",
    durationMinutes: 15,
    enabled: true,
    weatherSkip: true,
    createdAt: bigintNow(),
  },
  {
    id: "s2",
    zoneId: "z2",
    gardenId: "garden-1",
    name: "Tomato Deep Water",
    frequency: "every_other_day",
    timeOfDay: "06:30",
    durationMinutes: 20,
    enabled: true,
    weatherSkip: true,
    createdAt: bigintNow(),
  },
  {
    id: "s3",
    zoneId: "z3",
    gardenId: "garden-1",
    name: "Lettuce Mist",
    frequency: "daily",
    timeOfDay: "08:00",
    durationMinutes: 10,
    enabled: true,
    weatherSkip: false,
    createdAt: bigintNow(),
  },
  {
    id: "s4",
    zoneId: "z4",
    gardenId: "garden-2",
    name: "Pepper Afternoon",
    frequency: "every_other_day",
    timeOfDay: "17:00",
    durationMinutes: 12,
    enabled: false,
    weatherSkip: true,
    createdAt: bigintNow(),
  },
];

const MOCK_ALERTS: Alert[] = [
  {
    id: "a1",
    gardenId: "garden-1",
    zoneId: "z2",
    severity: "warning",
    title: "Low Soil Moisture",
    message:
      "Tomatoes zone moisture at 22% — below threshold of 30%. Consider watering soon.",
    read: false,
    createdAt: bigintNow() - 7_200_000_000_000n,
  },
  {
    id: "a2",
    gardenId: "garden-1",
    zoneId: null,
    severity: "info",
    title: "Rain Forecast",
    message:
      "Rain expected tomorrow morning. 2 schedules will be skipped automatically.",
    read: false,
    createdAt: bigintNow() - 3_600_000_000_000n,
  },
  {
    id: "a3",
    gardenId: "garden-2",
    zoneId: "z4",
    severity: "critical",
    title: "Zone Offline",
    message:
      "Peppers zone has not reported moisture data for 24 hours. Check connection.",
    read: true,
    createdAt: bigintNow() - 86_400_000_000_000n,
  },
];

const MOCK_WEATHER: WeatherData = {
  gardenId: "garden-1",
  temperatureCelsius: 22,
  humidity: 61,
  precipitationMm: 0,
  willRain: true,
  updatedAt: bigintNow(),
  forecast: [
    { date: "Mon", high: 22, low: 16, icon: "⛅", precipitationMm: 0 },
    { date: "Tue", high: 23, low: 17, icon: "☀️", precipitationMm: 0 },
    { date: "Wed", high: 20, low: 15, icon: "🌧️", precipitationMm: 5.2 },
    { date: "Thu", high: 18, low: 13, icon: "🌧️", precipitationMm: 8.1 },
  ],
};

const MOCK_USAGE: ZoneUsageSummary[] = [
  {
    zoneId: "z1",
    zoneName: "Basil & Mint",
    totalLiters: 42,
    totalEvents: 14,
    totalCost: 0.11,
  },
  {
    zoneId: "z2",
    zoneName: "Tomatoes",
    totalLiters: 88,
    totalEvents: 9,
    totalCost: 0.22,
  },
  {
    zoneId: "z3",
    zoneName: "Lettuce Row",
    totalLiters: 31,
    totalEvents: 18,
    totalCost: 0.08,
  },
  {
    zoneId: "z4",
    zoneName: "Peppers",
    totalLiters: 19,
    totalEvents: 6,
    totalCost: 0.05,
  },
  {
    zoneId: "z5",
    zoneName: "Strawberries",
    totalLiters: 55,
    totalEvents: 12,
    totalCost: 0.14,
  },
];

const MOCK_EVENTS: WateringEvent[] = Array.from({ length: 30 }, (_, i) => ({
  id: `e${i}`,
  zoneId: MOCK_ZONES[i % MOCK_ZONES.length].id,
  gardenId: "garden-1",
  startedAt: bigintNow() - BigInt(i) * 86_400_000_000_000n,
  endedAt: bigintNow() - BigInt(i) * 86_400_000_000_000n + 900_000_000_000n,
  litersUsed: Math.round(5 + Math.random() * 15),
  skipped: Math.random() < 0.15,
  skipReason: Math.random() < 0.15 ? "Rain forecast" : null,
}));

// ── In-memory state (replaces backend while stub is empty) ────────────────────

let _gardens = [...MOCK_GARDENS];
let _zones = [...MOCK_ZONES];
let _schedules = [...MOCK_SCHEDULES];
let _alerts = [...MOCK_ALERTS];
let _profile: UserProfile | null = null;

// ── Garden hooks ──────────────────────────────────────────────────────────────

export function useListGardens() {
  return useQuery<Garden[]>({
    queryKey: ["gardens"],
    queryFn: async () => _gardens,
    enabled: true,
  });
}

export function useCreateGarden() {
  const qc = useQueryClient();
  return useMutation<Garden, Error, CreateGardenInput>({
    mutationFn: async (input) => {
      const g: Garden = {
        ...input,
        id: makeId(),
        createdAt: bigintNow(),
        updatedAt: bigintNow(),
        ownerId: "default",
      };
      _gardens = [..._gardens, g];
      return g;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["gardens"] });
    },
  });
}

export function useUpdateGarden() {
  const qc = useQueryClient();
  return useMutation<Garden, Error, Partial<Garden> & { id: string }>({
    mutationFn: async (input) => {
      _gardens = _gardens.map((g) =>
        g.id === input.id ? { ...g, ...input, updatedAt: bigintNow() } : g,
      );
      return _gardens.find((g) => g.id === input.id)!;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["gardens"] });
    },
  });
}

export function useDeleteGarden() {
  const qc = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: async (id) => {
      _gardens = _gardens.filter((g) => g.id !== id);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["gardens"] });
    },
  });
}

// ── Zone hooks ────────────────────────────────────────────────────────────────

export function useListZones(gardenId?: string) {
  return useQuery<Zone[]>({
    queryKey: ["zones", gardenId],
    queryFn: async () =>
      gardenId ? _zones.filter((z) => z.gardenId === gardenId) : _zones,
    enabled: true,
  });
}

export function useCreateZone() {
  const qc = useQueryClient();
  return useMutation<Zone, Error, CreateZoneInput>({
    mutationFn: async (input) => {
      const z: Zone = {
        ...input,
        id: makeId(),
        status: "idle",
        soilMoisture: 50,
        lastWatered: null,
        nextScheduled: null,
        isWatering: false,
        totalLiters: 0,
      };
      _zones = [..._zones, z];
      return z;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["zones"] });
    },
  });
}

export function useUpdateZone() {
  const qc = useQueryClient();
  return useMutation<Zone, Error, Partial<Zone> & { id: string }>({
    mutationFn: async (input) => {
      _zones = _zones.map((z) => (z.id === input.id ? { ...z, ...input } : z));
      return _zones.find((z) => z.id === input.id)!;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["zones"] });
    },
  });
}

export function useDeleteZone() {
  const qc = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: async (id) => {
      _zones = _zones.filter((z) => z.id !== id);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["zones"] });
    },
  });
}

export function useStartWatering() {
  const qc = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: async (zoneId) => {
      _zones = _zones.map((z) =>
        z.id === zoneId ? { ...z, isWatering: true, status: "watering" } : z,
      );
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["zones"] });
    },
  });
}

export function useStopWatering() {
  const qc = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: async (zoneId) => {
      _zones = _zones.map((z) =>
        z.id === zoneId
          ? {
              ...z,
              isWatering: false,
              status: "active",
              lastWatered: bigintNow(),
            }
          : z,
      );
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["zones"] });
    },
  });
}

// ── Schedule hooks ────────────────────────────────────────────────────────────

export function useListSchedules(gardenId?: string) {
  return useQuery<Schedule[]>({
    queryKey: ["schedules", gardenId],
    queryFn: async () =>
      gardenId ? _schedules.filter((s) => s.gardenId === gardenId) : _schedules,
    enabled: true,
  });
}

export function useCreateSchedule() {
  const qc = useQueryClient();
  return useMutation<Schedule, Error, CreateScheduleInput>({
    mutationFn: async (input) => {
      const s: Schedule = {
        ...input,
        id: makeId(),
        enabled: true,
        createdAt: bigintNow(),
      };
      _schedules = [..._schedules, s];
      return s;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["schedules"] });
    },
  });
}

export function useUpdateSchedule() {
  const qc = useQueryClient();
  return useMutation<Schedule, Error, Partial<Schedule> & { id: string }>({
    mutationFn: async (input) => {
      _schedules = _schedules.map((s) =>
        s.id === input.id ? { ...s, ...input } : s,
      );
      return _schedules.find((s) => s.id === input.id)!;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["schedules"] });
    },
  });
}

export function useDeleteSchedule() {
  const qc = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: async (id) => {
      _schedules = _schedules.filter((s) => s.id !== id);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["schedules"] });
    },
  });
}

// ── Alert hooks ───────────────────────────────────────────────────────────────

export function useListAlerts() {
  return useQuery<Alert[]>({
    queryKey: ["alerts"],
    queryFn: async () => _alerts,
    enabled: true,
  });
}

export function useMarkAlertRead() {
  const qc = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: async (id) => {
      _alerts = _alerts.map((a) => (a.id === id ? { ...a, read: true } : a));
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["alerts"] });
    },
  });
}

export function useMarkAllAlertsRead() {
  const qc = useQueryClient();
  return useMutation<void, Error, void>({
    mutationFn: async () => {
      _alerts = _alerts.map((a) => ({ ...a, read: true }));
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["alerts"] });
    },
  });
}

// ── Weather hooks ─────────────────────────────────────────────────────────────

export function useWeatherData(gardenId?: string) {
  return useQuery<WeatherData>({
    queryKey: ["weather", gardenId],
    queryFn: async () => MOCK_WEATHER,
    enabled: true,
    staleTime: 10 * 60 * 1000,
  });
}

// ── Usage hooks ───────────────────────────────────────────────────────────────

export function useZoneUsageSummary(gardenId?: string) {
  return useQuery<ZoneUsageSummary[]>({
    queryKey: ["usage-summary", gardenId],
    queryFn: async () => {
      if (!gardenId) return MOCK_USAGE;
      const zoneIds = new Set(
        _zones.filter((z) => z.gardenId === gardenId).map((z) => z.id),
      );
      return MOCK_USAGE.filter((u) => zoneIds.has(u.zoneId));
    },
    enabled: true,
  });
}

export function useLast30DaysEvents(gardenId?: string) {
  return useQuery<WateringEvent[]>({
    queryKey: ["events-30d", gardenId],
    queryFn: async () => MOCK_EVENTS,
    enabled: true,
  });
}

// ── User profile hooks ────────────────────────────────────────────────────────

export function useUserProfile() {
  return useQuery<UserProfile | null>({
    queryKey: ["profile"],
    queryFn: async () => _profile,
    enabled: true,
  });
}

export function useUpsertProfile() {
  const qc = useQueryClient();
  return useMutation<UserProfile, Error, OnboardingInput>({
    mutationFn: async (input) => {
      const p: UserProfile = {
        ...input,
        principalId: "default",
        onboardingComplete: true,
        createdAt: bigintNow(),
      };
      _profile = p;
      return p;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}
