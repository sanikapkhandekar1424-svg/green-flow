import GardenTypes "../types/garden";
import ScheduleTypes "../types/schedule";
import Common "../types/common";
import GardenLib "../lib/garden";
import ScheduleLib "../lib/schedule";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

mixin (
  gardens : List.List<GardenTypes.Garden>,
  zones : List.List<GardenTypes.Zone>,
  schedules : List.List<ScheduleTypes.Schedule>,
) {
  public shared query ({ caller }) func listGardens() : async [GardenTypes.GardenView] {
    GardenLib.listGardens(gardens, caller);
  };

  public shared query ({ caller }) func getGarden(gardenId : Common.GardenId) : async ?GardenTypes.GardenView {
    GardenLib.getGarden(gardens, caller, gardenId);
  };

  public shared ({ caller }) func createGarden(input : GardenTypes.CreateGardenInput) : async GardenTypes.GardenView {
    let nextId = gardens.size() + 1;
    GardenLib.createGarden(gardens, nextId, caller, input);
  };

  public shared ({ caller }) func deleteGarden(gardenId : Common.GardenId) : async () {
    GardenLib.deleteGarden(gardens, caller, gardenId);
  };

  public shared query ({ caller }) func listZones(gardenId : Common.GardenId) : async [GardenTypes.ZoneView] {
    switch (GardenLib.getGarden(gardens, caller, gardenId)) {
      case null [];
      case (?_) GardenLib.listZones(zones, gardenId);
    };
  };

  public shared query ({ caller }) func getZone(zoneId : Common.ZoneId) : async ?GardenTypes.ZoneView {
    GardenLib.getZone(zones, zoneId);
  };

  public shared ({ caller }) func createZone(input : GardenTypes.CreateZoneInput) : async GardenTypes.ZoneView {
    switch (GardenLib.getGarden(gardens, caller, input.gardenId)) {
      case null { Runtime.trap("Garden not found or access denied") };
      case (?_) {
        let nextId = zones.size() + 1;
        GardenLib.createZone(zones, nextId, input);
      };
    };
  };

  public shared ({ caller }) func updateZone(zoneId : Common.ZoneId, input : GardenTypes.UpdateZoneInput) : async ?GardenTypes.ZoneView {
    GardenLib.updateZone(zones, zoneId, input);
  };

  public shared ({ caller }) func deleteZone(zoneId : Common.ZoneId) : async () {
    GardenLib.deleteZone(zones, zoneId);
  };

  /// Dashboard: returns a zone view together with its schedules
  public shared query ({ caller }) func getZoneWithSchedules(zoneId : Common.ZoneId) : async ?(GardenTypes.ZoneView, [ScheduleTypes.ScheduleView]) {
    switch (GardenLib.getZone(zones, zoneId)) {
      case null null;
      case (?zoneView) {
        let zoneSchedules = ScheduleLib.listSchedules(schedules, zoneId);
        ?(zoneView, zoneSchedules);
      };
    };
  };

  /// Dashboard: returns a garden with all its zones
  public shared query ({ caller }) func getGardenOverview(gardenId : Common.GardenId) : async ?(GardenTypes.GardenView, [GardenTypes.ZoneView]) {
    switch (GardenLib.getGarden(gardens, caller, gardenId)) {
      case null null;
      case (?gardenView) {
        let gardenZones = GardenLib.listZones(zones, gardenId);
        ?(gardenView, gardenZones);
      };
    };
  };
};
