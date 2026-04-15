// ── Shared domain types matching backend shapes ──────────────────────────────

export type ZoneType =
  | "bed"
  | "container"
  | "raised_bed"
  | "lawn"
  | "greenhouse";
export type ZoneStatus = "active" | "watering" | "idle" | "warning" | "error";
export type AlertSeverity = "info" | "warning" | "critical";
export type ScheduleFrequency =
  | "daily"
  | "every_other_day"
  | "weekly"
  | "custom";

export interface Garden {
  id: string;
  name: string;
  location: string;
  gardenType: string;
  costPer1000L: number;
  createdAt: bigint;
  updatedAt: bigint;
  ownerId: string;
}

export interface Zone {
  id: string;
  gardenId: string;
  name: string;
  zoneType: ZoneType;
  status: ZoneStatus;
  soilMoisture: number; // 0–100 %
  moistureThreshold: number; // low-moisture alert threshold
  lastWatered: bigint | null;
  nextScheduled: bigint | null;
  isWatering: boolean;
  durationMinutes: number;
  totalLiters: number;
}

export interface Schedule {
  id: string;
  zoneId: string;
  gardenId: string;
  name: string;
  frequency: ScheduleFrequency;
  timeOfDay: string; // "HH:MM"
  durationMinutes: number;
  enabled: boolean;
  weatherSkip: boolean;
  createdAt: bigint;
}

export interface WateringEvent {
  id: string;
  zoneId: string;
  gardenId: string;
  startedAt: bigint;
  endedAt: bigint | null;
  litersUsed: number;
  skipped: boolean;
  skipReason: string | null;
}

export interface ZoneUsageSummary {
  zoneId: string;
  zoneName: string;
  totalLiters: number;
  totalEvents: number;
  totalCost: number;
}

export interface WeatherData {
  gardenId: string;
  temperatureCelsius: number;
  humidity: number;
  precipitationMm: number;
  willRain: boolean;
  forecast: WeatherDay[];
  updatedAt: bigint;
}

export interface WeatherDay {
  date: string;
  high: number;
  low: number;
  icon: string; // emoji or weather code
  precipitationMm: number;
}

export interface Alert {
  id: string;
  gardenId: string;
  zoneId: string | null;
  severity: AlertSeverity;
  title: string;
  message: string;
  read: boolean;
  createdAt: bigint;
}

export interface UserProfile {
  principalId: string;
  displayName: string;
  location: string;
  gardenType: string;
  costPer1000L: number;
  onboardingComplete: boolean;
  createdAt: bigint;
}

// ── View models (enriched for UI) ─────────────────────────────────────────────

export interface GardenView extends Garden {
  zoneCount: number;
  activeAlertCount: number;
}

export interface ZoneView extends Zone {
  gardenName: string;
  scheduleCount: number;
}

export interface ScheduleView extends Schedule {
  zoneName: string;
  gardenName: string;
}

// ── Form inputs ───────────────────────────────────────────────────────────────

export interface CreateGardenInput {
  name: string;
  location: string;
  gardenType: string;
  costPer1000L: number;
}

export interface CreateZoneInput {
  gardenId: string;
  name: string;
  zoneType: ZoneType;
  moistureThreshold: number;
  durationMinutes: number;
}

export interface CreateScheduleInput {
  zoneId: string;
  gardenId: string;
  name: string;
  frequency: ScheduleFrequency;
  timeOfDay: string;
  durationMinutes: number;
  weatherSkip: boolean;
}

export interface OnboardingInput {
  displayName: string;
  location: string;
  gardenType: string;
  costPer1000L: number;
}
