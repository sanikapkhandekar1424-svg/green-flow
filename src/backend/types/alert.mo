import Common "common";

module {
  public type AlertKind = {
    #lowMoisture : { zoneId : Common.ZoneId; currentPct : Nat };
    #rainSkip : { zoneId : Common.ZoneId; scheduleId : Common.ScheduleId };
    #notWateredInDays : { zoneId : Common.ZoneId; daysSince : Nat };
  };

  public type Alert = {
    id : Common.AlertId;
    userId : Common.UserId;
    kind : AlertKind;
    createdAt : Common.Timestamp;
    var read : Bool;
  };

  public type AlertView = {
    id : Common.AlertId;
    userId : Common.UserId;
    kind : AlertKind;
    createdAt : Common.Timestamp;
    read : Bool;
  };
};
