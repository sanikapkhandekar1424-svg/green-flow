import AlertTypes "../types/alert";
import GardenTypes "../types/garden";
import Common "../types/common";
import AlertLib "../lib/alert";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  alerts : List.List<AlertTypes.Alert>,
  zones : List.List<GardenTypes.Zone>,
) {
  public shared query ({ caller }) func listAlerts() : async [AlertTypes.AlertView] {
    AlertLib.listAlerts(alerts, caller);
  };

  public shared ({ caller }) func markAlertRead(alertId : Common.AlertId) : async () {
    AlertLib.markAlertRead(alerts, alertId, caller);
  };

  /// Trigger a check for new alerts (low moisture, overdue watering)
  public shared ({ caller }) func checkAlerts() : async () {
    let now = Time.now();
    let startId = alerts.size() + 1;
    let afterMoisture = AlertLib.checkMoistureAlerts(alerts, zones, startId, caller, now);
    ignore AlertLib.checkOverdueAlerts(alerts, zones, afterMoisture, caller, now, 3);
  };
};
