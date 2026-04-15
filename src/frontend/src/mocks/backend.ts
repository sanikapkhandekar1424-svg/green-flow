import type { backendInterface, GardenView, ZoneView, ScheduleView, AlertView, WateringEvent, WeatherData, ZoneUsageSummary, UserProfileView } from "../backend";
import { SoilType, ZoneStatus, ZoneType } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);
const oneHourAgo = now - BigInt(3_600_000_000_000);

const garden1: GardenView = {
  id: BigInt(1),
  ownerId: { toText: () => "user-1" } as any,
  name: "Rooftop Garden",
  location: "New York, NY",
};

const garden2: GardenView = {
  id: BigInt(2),
  ownerId: { toText: () => "user-1" } as any,
  name: "Balcony Beds",
  location: "New York, NY",
};

const zone1: ZoneView = {
  id: BigInt(1),
  gardenId: BigInt(1),
  name: "Tomatoes",
  plantType: "Tomato",
  soilType: SoilType.loamy,
  zoneType: ZoneType.raisedBed,
  rootDepthCm: BigInt(30),
  soilMoisturePct: BigInt(72),
  moistureAlertThreshold: BigInt(30),
  status: ZoneStatus.idle,
  lastWateredAt: oneHourAgo,
};

const zone2: ZoneView = {
  id: BigInt(2),
  gardenId: BigInt(1),
  name: "Herbs",
  plantType: "Mixed Herbs",
  soilType: SoilType.sandy,
  zoneType: ZoneType.container,
  rootDepthCm: BigInt(15),
  soilMoisturePct: BigInt(38),
  moistureAlertThreshold: BigInt(35),
  status: ZoneStatus.idle,
  lastWateredAt: now - BigInt(7_200_000_000_000),
};

const zone3: ZoneView = {
  id: BigInt(3),
  gardenId: BigInt(1),
  name: "Lettuce Bed",
  plantType: "Lettuce",
  soilType: SoilType.loamy,
  zoneType: ZoneType.inGroundBed,
  rootDepthCm: BigInt(20),
  soilMoisturePct: BigInt(18),
  moistureAlertThreshold: BigInt(30),
  status: ZoneStatus.idle,
  lastWateredAt: now - BigInt(86_400_000_000_000) * BigInt(2),
};

const zone4: ZoneView = {
  id: BigInt(4),
  gardenId: BigInt(1),
  name: "Strawberries",
  plantType: "Strawberry",
  soilType: SoilType.sandy,
  zoneType: ZoneType.container,
  rootDepthCm: BigInt(20),
  soilMoisturePct: BigInt(55),
  moistureAlertThreshold: BigInt(30),
  status: ZoneStatus.watering,
  lastWateredAt: now,
};

const schedule1: ScheduleView = {
  id: BigInt(1),
  zoneId: BigInt(1),
  name: "Morning Watering",
  active: true,
  startTimeHour: BigInt(7),
  startTimeMinute: BigInt(0),
  durationMinutes: BigInt(15),
  frequency: { __kind__: "daily", daily: null },
  weatherAwareSkip: true,
};

const alert1: AlertView = {
  id: BigInt(1),
  userId: { toText: () => "user-1" } as any,
  kind: {
    __kind__: "lowMoisture",
    lowMoisture: { currentPct: BigInt(18), zoneId: BigInt(3) },
  },
  createdAt: now - BigInt(1_800_000_000_000),
  read: false,
};

const alert2: AlertView = {
  id: BigInt(2),
  userId: { toText: () => "user-1" } as any,
  kind: {
    __kind__: "notWateredInDays",
    notWateredInDays: { daysSince: BigInt(2), zoneId: BigInt(3) },
  },
  createdAt: now - BigInt(3_600_000_000_000),
  read: false,
};

const weatherData: WeatherData = {
  fetchedAt: now,
  location: "New York, NY",
  temperatureCelsius: 22.5,
  humidityPct: 58,
  rainForecast24hMm: 2.1,
};

const usageSummary: ZoneUsageSummary = {
  zoneId: BigInt(1),
  totalLiters: 42.5,
  estimatedCost: 0.08,
  monthYear: "2026-04",
};

const wateringEvent: WateringEvent = {
  id: BigInt(1),
  zoneId: BigInt(1),
  startedAt: oneHourAgo,
  endedAt: now - BigInt(1_800_000_000_000),
  litersUsed: 8.5,
  skippedDueToRain: false,
  scheduleId: BigInt(1),
};

const userProfile: UserProfileView = {
  id: { toText: () => "user-1" } as any,
  location: "New York, NY",
  preferredGardenType: { __kind__: "rooftop", rooftop: null },
  costPer1000L: 2.0,
  onboardingComplete: true,
};

export const mockBackend: backendInterface = {
  checkAlerts: async () => undefined,
  completeOnboarding: async () => undefined,
  createGarden: async () => garden1,
  createSchedule: async () => schedule1,
  createZone: async () => zone1,
  deleteGarden: async () => undefined,
  deleteSchedule: async () => undefined,
  deleteZone: async () => undefined,
  getGarden: async () => garden1,
  getGardenOverview: async () => [garden1, [zone1, zone2, zone3, zone4]],
  getMyProfile: async () => userProfile,
  getSchedule: async () => schedule1,
  getWeather: async () => weatherData,
  getZone: async () => zone1,
  getZoneHistory: async () => [wateringEvent],
  getZoneUsageSummary: async () => usageSummary,
  getZoneWithSchedules: async () => [zone1, [schedule1]],
  listAlerts: async () => [alert1, alert2],
  listGardens: async () => [garden1, garden2],
  listSchedules: async () => [schedule1],
  listZones: async () => [zone1, zone2, zone3, zone4],
  markAlertRead: async () => undefined,
  saveProfile: async () => undefined,
  skipScheduledWatering: async () => undefined,
  startManualWatering: async () => wateringEvent,
  stopWatering: async () => undefined,
  updateSchedule: async () => schedule1,
  updateSoilMoisture: async () => undefined,
  updateWeatherData: async () => undefined,
  updateZone: async () => zone1,
};
