import Common "common";

module {
  public type WateringEvent = {
    id : Common.WateringEventId;
    zoneId : Common.ZoneId;
    scheduleId : ?Common.ScheduleId; // null = manual trigger
    startedAt : Common.Timestamp;
    endedAt : ?Common.Timestamp;
    litersUsed : Float;
    skippedDueToRain : Bool;
  };

  public type ZoneUsageSummary = {
    zoneId : Common.ZoneId;
    monthYear : Text;       // "YYYY-MM"
    totalLiters : Float;
    estimatedCost : Float;
  };

  public type WeatherData = {
    location : Text;
    temperatureCelsius : Float;
    humidityPct : Float;
    rainForecast24hMm : Float;
    fetchedAt : Common.Timestamp;
  };
};
