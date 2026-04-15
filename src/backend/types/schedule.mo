import Common "common";

module {
  public type Frequency = {
    #daily;
    #everyNDays : Nat;
    #weekly;
    #customDays : [Nat]; // 0=Sun, 1=Mon, ..., 6=Sat
  };

  public type Schedule = {
    id : Common.ScheduleId;
    zoneId : Common.ZoneId;
    var name : Text;
    var startTimeHour : Nat;   // 0-23
    var startTimeMinute : Nat; // 0-59
    var frequency : Frequency;
    var durationMinutes : Nat;
    var weatherAwareSkip : Bool;
    var active : Bool;
  };

  public type ScheduleView = {
    id : Common.ScheduleId;
    zoneId : Common.ZoneId;
    name : Text;
    startTimeHour : Nat;
    startTimeMinute : Nat;
    frequency : Frequency;
    durationMinutes : Nat;
    weatherAwareSkip : Bool;
    active : Bool;
  };

  public type CreateScheduleInput = {
    zoneId : Common.ZoneId;
    name : Text;
    startTimeHour : Nat;
    startTimeMinute : Nat;
    frequency : Frequency;
    durationMinutes : Nat;
    weatherAwareSkip : Bool;
  };

  public type UpdateScheduleInput = {
    name : Text;
    startTimeHour : Nat;
    startTimeMinute : Nat;
    frequency : Frequency;
    durationMinutes : Nat;
    weatherAwareSkip : Bool;
    active : Bool;
  };
};
