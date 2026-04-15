import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface WateringEvent {
    id: WateringEventId;
    startedAt: Timestamp;
    skippedDueToRain: boolean;
    endedAt?: Timestamp;
    scheduleId?: ScheduleId;
    zoneId: ZoneId;
    litersUsed: number;
}
export interface UpdateZoneInput {
    soilType: SoilType;
    plantType: string;
    name: string;
    rootDepthCm: bigint;
    zoneType: ZoneType;
    moistureAlertThreshold: bigint;
}
export type Timestamp = bigint;
export interface ScheduleView {
    id: ScheduleId;
    active: boolean;
    startTimeMinute: bigint;
    name: string;
    durationMinutes: bigint;
    frequency: Frequency;
    weatherAwareSkip: boolean;
    startTimeHour: bigint;
    zoneId: ZoneId;
}
export interface GardenView {
    id: GardenId;
    ownerId: UserId;
    name: string;
    location: string;
}
export type GardenType = {
    __kind__: "rooftop";
    rooftop: null;
} | {
    __kind__: "balcony";
    balcony: null;
} | {
    __kind__: "backyard";
    backyard: null;
} | {
    __kind__: "other";
    other: string;
} | {
    __kind__: "communityPlot";
    communityPlot: null;
} | {
    __kind__: "indoor";
    indoor: null;
};
export interface WeatherData {
    fetchedAt: Timestamp;
    temperatureCelsius: number;
    rainForecast24hMm: number;
    humidityPct: number;
    location: string;
}
export interface AlertView {
    id: AlertId;
    userId: UserId;
    kind: AlertKind;
    createdAt: Timestamp;
    read: boolean;
}
export type AlertKind = {
    __kind__: "lowMoisture";
    lowMoisture: {
        currentPct: bigint;
        zoneId: ZoneId;
    };
} | {
    __kind__: "notWateredInDays";
    notWateredInDays: {
        daysSince: bigint;
        zoneId: ZoneId;
    };
} | {
    __kind__: "rainSkip";
    rainSkip: {
        scheduleId: ScheduleId;
        zoneId: ZoneId;
    };
};
export type AlertId = bigint;
export type WateringEventId = bigint;
export type ZoneId = bigint;
export type UserId = Principal;
export type ScheduleId = bigint;
export interface CreateScheduleInput {
    startTimeMinute: bigint;
    name: string;
    durationMinutes: bigint;
    frequency: Frequency;
    weatherAwareSkip: boolean;
    startTimeHour: bigint;
    zoneId: ZoneId;
}
export interface ZoneUsageSummary {
    totalLiters: number;
    estimatedCost: number;
    zoneId: ZoneId;
    monthYear: string;
}
export interface UserProfileView {
    id: UserId;
    preferredGardenType: GardenType;
    onboardingComplete: boolean;
    costPer1000L: number;
    location: string;
}
export interface CreateZoneInput {
    soilType: SoilType;
    plantType: string;
    gardenId: GardenId;
    name: string;
    rootDepthCm: bigint;
    zoneType: ZoneType;
    moistureAlertThreshold: bigint;
}
export interface UpdateScheduleInput {
    active: boolean;
    startTimeMinute: bigint;
    name: string;
    durationMinutes: bigint;
    frequency: Frequency;
    weatherAwareSkip: boolean;
    startTimeHour: bigint;
}
export interface CreateGardenInput {
    name: string;
    location: string;
}
export interface ZoneView {
    id: ZoneId;
    status: ZoneStatus;
    soilType: SoilType;
    plantType: string;
    gardenId: GardenId;
    name: string;
    rootDepthCm: bigint;
    soilMoisturePct: bigint;
    zoneType: ZoneType;
    moistureAlertThreshold: bigint;
    lastWateredAt?: Timestamp;
}
export type Frequency = {
    __kind__: "customDays";
    customDays: Array<bigint>;
} | {
    __kind__: "everyNDays";
    everyNDays: bigint;
} | {
    __kind__: "daily";
    daily: null;
} | {
    __kind__: "weekly";
    weekly: null;
};
export type GardenId = bigint;
export enum SoilType {
    clay = "clay",
    sandy = "sandy",
    loamy = "loamy",
    silty = "silty",
    chalky = "chalky",
    peaty = "peaty"
}
export enum ZoneStatus {
    watering = "watering",
    skipped = "skipped",
    idle = "idle"
}
export enum ZoneType {
    raisedBed = "raisedBed",
    container = "container",
    inGroundBed = "inGroundBed"
}
export interface backendInterface {
    checkAlerts(): Promise<void>;
    completeOnboarding(): Promise<void>;
    createGarden(input: CreateGardenInput): Promise<GardenView>;
    createSchedule(input: CreateScheduleInput): Promise<ScheduleView>;
    createZone(input: CreateZoneInput): Promise<ZoneView>;
    deleteGarden(gardenId: GardenId): Promise<void>;
    deleteSchedule(scheduleId: ScheduleId): Promise<void>;
    deleteZone(zoneId: ZoneId): Promise<void>;
    getGarden(gardenId: GardenId): Promise<GardenView | null>;
    getGardenOverview(gardenId: GardenId): Promise<[GardenView, Array<ZoneView>] | null>;
    getMyProfile(): Promise<UserProfileView | null>;
    getSchedule(scheduleId: ScheduleId): Promise<ScheduleView | null>;
    getWeather(location: string): Promise<WeatherData | null>;
    getZone(zoneId: ZoneId): Promise<ZoneView | null>;
    getZoneHistory(zoneId: ZoneId): Promise<Array<WateringEvent>>;
    getZoneUsageSummary(zoneId: ZoneId, monthYear: string, costPer1000L: number): Promise<ZoneUsageSummary>;
    getZoneWithSchedules(zoneId: ZoneId): Promise<[ZoneView, Array<ScheduleView>] | null>;
    listAlerts(): Promise<Array<AlertView>>;
    listGardens(): Promise<Array<GardenView>>;
    listSchedules(zoneId: ZoneId): Promise<Array<ScheduleView>>;
    listZones(gardenId: GardenId): Promise<Array<ZoneView>>;
    markAlertRead(alertId: AlertId): Promise<void>;
    saveProfile(location: string, preferredGardenType: GardenType, costPer1000L: number): Promise<void>;
    skipScheduledWatering(zoneId: ZoneId, scheduleId: ScheduleId): Promise<void>;
    startManualWatering(zoneId: ZoneId): Promise<WateringEvent>;
    stopWatering(eventId: WateringEventId, litersUsed: number): Promise<void>;
    updateSchedule(scheduleId: ScheduleId, input: UpdateScheduleInput): Promise<ScheduleView | null>;
    updateSoilMoisture(zoneId: ZoneId, moisturePct: bigint): Promise<void>;
    updateWeatherData(location: string, temperatureCelsius: number, humidityPct: number, rainForecast24hMm: number): Promise<void>;
    updateZone(zoneId: ZoneId, input: UpdateZoneInput): Promise<ZoneView | null>;
}
