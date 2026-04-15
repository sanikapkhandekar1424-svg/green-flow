import ScheduleTypes "../types/schedule";
import Common "../types/common";
import List "mo:core/List";

module {
  public func listSchedules(
    schedules : List.List<ScheduleTypes.Schedule>,
    zoneId : Common.ZoneId,
  ) : [ScheduleTypes.ScheduleView] {
    schedules
      .filter(func(s : ScheduleTypes.Schedule) : Bool { s.zoneId == zoneId })
      .map<ScheduleTypes.Schedule, ScheduleTypes.ScheduleView>(func(s) { toView(s) })
      .toArray();
  };

  public func getSchedule(
    schedules : List.List<ScheduleTypes.Schedule>,
    scheduleId : Common.ScheduleId,
  ) : ?ScheduleTypes.ScheduleView {
    switch (schedules.find(func(s : ScheduleTypes.Schedule) : Bool { s.id == scheduleId })) {
      case (?s) ?toView(s);
      case null null;
    };
  };

  public func createSchedule(
    schedules : List.List<ScheduleTypes.Schedule>,
    nextId : Nat,
    input : ScheduleTypes.CreateScheduleInput,
  ) : ScheduleTypes.ScheduleView {
    let schedule : ScheduleTypes.Schedule = {
      id = nextId;
      zoneId = input.zoneId;
      var name = input.name;
      var startTimeHour = input.startTimeHour;
      var startTimeMinute = input.startTimeMinute;
      var frequency = input.frequency;
      var durationMinutes = input.durationMinutes;
      var weatherAwareSkip = input.weatherAwareSkip;
      var active = true;
    };
    schedules.add(schedule);
    toView(schedule);
  };

  public func updateSchedule(
    schedules : List.List<ScheduleTypes.Schedule>,
    scheduleId : Common.ScheduleId,
    input : ScheduleTypes.UpdateScheduleInput,
  ) : ?ScheduleTypes.ScheduleView {
    switch (schedules.find(func(s : ScheduleTypes.Schedule) : Bool { s.id == scheduleId })) {
      case (?s) {
        s.name := input.name;
        s.startTimeHour := input.startTimeHour;
        s.startTimeMinute := input.startTimeMinute;
        s.frequency := input.frequency;
        s.durationMinutes := input.durationMinutes;
        s.weatherAwareSkip := input.weatherAwareSkip;
        s.active := input.active;
        ?toView(s);
      };
      case null null;
    };
  };

  public func deleteSchedule(
    schedules : List.List<ScheduleTypes.Schedule>,
    scheduleId : Common.ScheduleId,
  ) : () {
    let filtered = schedules.filter(func(s : ScheduleTypes.Schedule) : Bool { s.id != scheduleId });
    schedules.clear();
    schedules.append(filtered);
  };

  public func toView(s : ScheduleTypes.Schedule) : ScheduleTypes.ScheduleView {
    {
      id = s.id;
      zoneId = s.zoneId;
      name = s.name;
      startTimeHour = s.startTimeHour;
      startTimeMinute = s.startTimeMinute;
      frequency = s.frequency;
      durationMinutes = s.durationMinutes;
      weatherAwareSkip = s.weatherAwareSkip;
      active = s.active;
    };
  };
};
