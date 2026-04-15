import UserTypes "types/user";
import GardenTypes "types/garden";
import ScheduleTypes "types/schedule";
import WateringTypes "types/watering";
import AlertTypes "types/alert";

import UserMixin "mixins/user-api";
import GardenMixin "mixins/garden-api";
import ScheduleMixin "mixins/schedule-api";
import WateringMixin "mixins/watering-api";
import AlertMixin "mixins/alert-api";

import List "mo:core/List";

actor {
  // --- User state ---
  let profiles = List.empty<UserTypes.UserProfile>();

  // --- Garden state ---
  let gardens = List.empty<GardenTypes.Garden>();
  let zones = List.empty<GardenTypes.Zone>();

  // --- Schedule state ---
  let schedules = List.empty<ScheduleTypes.Schedule>();

  // --- Watering state ---
  let wateringEvents = List.empty<WateringTypes.WateringEvent>();
  let weatherData = List.empty<WateringTypes.WeatherData>();

  // --- Alert state ---
  let alerts = List.empty<AlertTypes.Alert>();

  // --- Mixin composition ---
  include UserMixin(profiles);
  include GardenMixin(gardens, zones, schedules);
  include ScheduleMixin(schedules);
  include WateringMixin(wateringEvents, weatherData, zones);
  include AlertMixin(alerts, zones);
};
