import ScheduleTypes "../types/schedule";
import Common "../types/common";
import ScheduleLib "../lib/schedule";
import List "mo:core/List";

mixin (
  schedules : List.List<ScheduleTypes.Schedule>,
) {
  public shared query ({ caller }) func listSchedules(zoneId : Common.ZoneId) : async [ScheduleTypes.ScheduleView] {
    ScheduleLib.listSchedules(schedules, zoneId);
  };

  public shared query ({ caller }) func getSchedule(scheduleId : Common.ScheduleId) : async ?ScheduleTypes.ScheduleView {
    ScheduleLib.getSchedule(schedules, scheduleId);
  };

  public shared ({ caller }) func createSchedule(input : ScheduleTypes.CreateScheduleInput) : async ScheduleTypes.ScheduleView {
    let nextId = schedules.size() + 1;
    ScheduleLib.createSchedule(schedules, nextId, input);
  };

  public shared ({ caller }) func updateSchedule(scheduleId : Common.ScheduleId, input : ScheduleTypes.UpdateScheduleInput) : async ?ScheduleTypes.ScheduleView {
    ScheduleLib.updateSchedule(schedules, scheduleId, input);
  };

  public shared ({ caller }) func deleteSchedule(scheduleId : Common.ScheduleId) : async () {
    ScheduleLib.deleteSchedule(schedules, scheduleId);
  };
};
