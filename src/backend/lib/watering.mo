import WateringTypes "../types/watering";
import GardenTypes "../types/garden";
import Common "../types/common";
import List "mo:core/List";

module {
  // 30 days in nanoseconds (2_592_000_000_000_000)
  let thirtyDaysNs : Int = 2_592_000_000_000_000;

  public func startWatering(
    events : List.List<WateringTypes.WateringEvent>,
    nextId : Nat,
    zoneId : Common.ZoneId,
    scheduleId : ?Common.ScheduleId,
    now : Common.Timestamp,
  ) : WateringTypes.WateringEvent {
    let event : WateringTypes.WateringEvent = {
      id = nextId;
      zoneId = zoneId;
      scheduleId = scheduleId;
      startedAt = now;
      endedAt = null;
      litersUsed = 0.0;
      skippedDueToRain = false;
    };
    events.add(event);
    event;
  };

  public func endWatering(
    events : List.List<WateringTypes.WateringEvent>,
    eventId : Common.WateringEventId,
    litersUsed : Float,
    now : Common.Timestamp,
  ) : () {
    // WateringEvent is immutable (no var fields) — rebuild in place
    events.mapInPlace(func(e : WateringTypes.WateringEvent) : WateringTypes.WateringEvent {
      if (e.id == eventId) {
        { e with endedAt = ?now; litersUsed = litersUsed };
      } else e;
    });
  };

  public func skipWatering(
    events : List.List<WateringTypes.WateringEvent>,
    nextId : Nat,
    zoneId : Common.ZoneId,
    scheduleId : Common.ScheduleId,
    now : Common.Timestamp,
  ) : WateringTypes.WateringEvent {
    let event : WateringTypes.WateringEvent = {
      id = nextId;
      zoneId = zoneId;
      scheduleId = ?scheduleId;
      startedAt = now;
      endedAt = ?now;
      litersUsed = 0.0;
      skippedDueToRain = true;
    };
    events.add(event);
    event;
  };

  public func getZoneUsageSummary(
    events : List.List<WateringTypes.WateringEvent>,
    zoneId : Common.ZoneId,
    monthYear : Text,
    costPer1000L : Float,
  ) : WateringTypes.ZoneUsageSummary {
    let totalLiters = events
      .filter(func(e : WateringTypes.WateringEvent) : Bool {
        e.zoneId == zoneId and not e.skippedDueToRain and timestampToMonthYear(e.startedAt) == monthYear
      })
      .foldLeft(0.0, func(acc : Float, e : WateringTypes.WateringEvent) : Float { acc + e.litersUsed });
    {
      zoneId = zoneId;
      monthYear = monthYear;
      totalLiters = totalLiters;
      estimatedCost = totalLiters * costPer1000L / 1000.0;
    };
  };

  public func getLast30DaysEvents(
    events : List.List<WateringTypes.WateringEvent>,
    zoneId : Common.ZoneId,
    now : Common.Timestamp,
  ) : [WateringTypes.WateringEvent] {
    let cutoff = now - thirtyDaysNs;
    events
      .filter(func(e : WateringTypes.WateringEvent) : Bool {
        e.zoneId == zoneId and e.startedAt >= cutoff
      })
      .toArray();
  };

  public func updateWeather(
    weatherMap : List.List<WateringTypes.WeatherData>,
    location : Text,
    data : WateringTypes.WeatherData,
  ) : () {
    let exists = weatherMap.find(func(w : WateringTypes.WeatherData) : Bool { w.location == location });
    switch (exists) {
      case (?_) {
        weatherMap.mapInPlace(func(w : WateringTypes.WeatherData) : WateringTypes.WeatherData {
          if (w.location == location) data else w;
        });
      };
      case null {
        weatherMap.add(data);
      };
    };
  };

  public func getWeather(
    weatherMap : List.List<WateringTypes.WeatherData>,
    location : Text,
  ) : ?WateringTypes.WeatherData {
    weatherMap.find(func(w : WateringTypes.WeatherData) : Bool { w.location == location });
  };

  // Helper: convert nanosecond timestamp to "YYYY-MM" string
  private func timestampToMonthYear(ts : Common.Timestamp) : Text {
    // ts is nanoseconds; convert to seconds
    let seconds = ts / 1_000_000_000;
    // Days since Unix epoch
    let days = seconds / 86400;
    // Approximate year/month using integer arithmetic
    // Using the algorithm: https://howardhinnant.github.io/date_algorithms.html
    let z = days + 719468;
    let era = (if (z >= 0) z else z - 146096) / 146097;
    let doe = z - era * 146097;
    let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let y = yoe + era * 400;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let month = mp + (if (mp < 10) 3 else -9);
    let year = y + (if (month <= 2) 1 else 0);
    let yearText = year.toText();
    let monthText = if (month < 10) "0" # month.toText() else month.toText();
    yearText # "-" # monthText;
  };
};
