import WateringTypes "../types/watering";
import GardenTypes "../types/garden";
import Common "../types/common";
import WateringLib "../lib/watering";
import GardenLib "../lib/garden";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  wateringEvents : List.List<WateringTypes.WateringEvent>,
  weatherData : List.List<WateringTypes.WeatherData>,
  zones : List.List<GardenTypes.Zone>,
) {
  /// Manually trigger watering for a zone (water now)
  public shared ({ caller }) func startManualWatering(zoneId : Common.ZoneId) : async WateringTypes.WateringEvent {
    let now = Time.now();
    // Set zone status to #watering
    switch (zones.find(func(z : GardenTypes.Zone) : Bool { z.id == zoneId })) {
      case (?z) { z.status := #watering };
      case null {};
    };
    let nextId = wateringEvents.size() + 1;
    WateringLib.startWatering(wateringEvents, nextId, zoneId, null, now);
  };

  /// Stop an active watering session and record liters used
  public shared ({ caller }) func stopWatering(eventId : Common.WateringEventId, litersUsed : Float) : async () {
    let now = Time.now();
    WateringLib.endWatering(wateringEvents, eventId, litersUsed, now);
    // Find the event to get the zoneId, then update zone status and lastWateredAt
    switch (wateringEvents.find(func(e : WateringTypes.WateringEvent) : Bool { e.id == eventId })) {
      case (?e) {
        switch (zones.find(func(z : GardenTypes.Zone) : Bool { z.id == e.zoneId })) {
          case (?z) {
            z.status := #idle;
            z.lastWateredAt := ?now;
          };
          case null {};
        };
      };
      case null {};
    };
  };

  /// Skip a scheduled watering session due to rain
  public shared ({ caller }) func skipScheduledWatering(zoneId : Common.ZoneId, scheduleId : Common.ScheduleId) : async () {
    let now = Time.now();
    let nextId = wateringEvents.size() + 1;
    let _ = WateringLib.skipWatering(wateringEvents, nextId, zoneId, scheduleId, now);
    // Update zone status to #skipped
    switch (zones.find(func(z : GardenTypes.Zone) : Bool { z.id == zoneId })) {
      case (?z) { z.status := #skipped };
      case null {};
    };
  };

  /// Get monthly usage summary for a zone (costPer1000L from user profile)
  public shared query ({ caller }) func getZoneUsageSummary(zoneId : Common.ZoneId, monthYear : Text, costPer1000L : Float) : async WateringTypes.ZoneUsageSummary {
    WateringLib.getZoneUsageSummary(wateringEvents, zoneId, monthYear, costPer1000L);
  };

  /// Get last 30 days of watering events for a zone
  public shared query ({ caller }) func getZoneHistory(zoneId : Common.ZoneId) : async [WateringTypes.WateringEvent] {
    WateringLib.getLast30DaysEvents(wateringEvents, zoneId, Time.now());
  };

  /// Get current weather data for a garden location
  public shared query ({ caller }) func getWeather(location : Text) : async ?WateringTypes.WeatherData {
    WateringLib.getWeather(weatherData, location);
  };

  /// Store updated weather data for a location
  public shared ({ caller }) func updateWeatherData(
    location : Text,
    temperatureCelsius : Float,
    humidityPct : Float,
    rainForecast24hMm : Float,
  ) : async () {
    let data : WateringTypes.WeatherData = {
      location = location;
      temperatureCelsius = temperatureCelsius;
      humidityPct = humidityPct;
      rainForecast24hMm = rainForecast24hMm;
      fetchedAt = Time.now();
    };
    WateringLib.updateWeather(weatherData, location, data);
  };

  /// Update soil moisture reading for a zone
  public shared ({ caller }) func updateSoilMoisture(zoneId : Common.ZoneId, moisturePct : Nat) : async () {
    GardenLib.updateZoneMoisture(zones, zoneId, moisturePct);
  };
};
