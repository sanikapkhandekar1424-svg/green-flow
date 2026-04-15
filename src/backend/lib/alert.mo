import AlertTypes "../types/alert";
import GardenTypes "../types/garden";
import Common "../types/common";
import List "mo:core/List";

module {
  // 1 day in nanoseconds (86_400_000_000_000)
  let oneDayNs : Int = 86_400_000_000_000;

  public func createAlert(
    alerts : List.List<AlertTypes.Alert>,
    nextId : Nat,
    userId : Common.UserId,
    kind : AlertTypes.AlertKind,
    now : Common.Timestamp,
  ) : AlertTypes.Alert {
    let alert : AlertTypes.Alert = {
      id = nextId;
      userId = userId;
      kind = kind;
      createdAt = now;
      var read = false;
    };
    alerts.add(alert);
    alert;
  };

  public func listAlerts(
    alerts : List.List<AlertTypes.Alert>,
    userId : Common.UserId,
  ) : [AlertTypes.AlertView] {
    alerts
      .filter(func(a : AlertTypes.Alert) : Bool { a.userId == userId and not a.read })
      .map<AlertTypes.Alert, AlertTypes.AlertView>(func(a) { toView(a) })
      .toArray();
  };

  public func markAlertRead(
    alerts : List.List<AlertTypes.Alert>,
    alertId : Common.AlertId,
    userId : Common.UserId,
  ) : () {
    switch (alerts.find(func(a : AlertTypes.Alert) : Bool { a.id == alertId and a.userId == userId })) {
      case (?a) { a.read := true };
      case null {};
    };
  };

  public func checkMoistureAlerts(
    alerts : List.List<AlertTypes.Alert>,
    zones : List.List<GardenTypes.Zone>,
    nextAlertId : Nat,
    userId : Common.UserId,
    now : Common.Timestamp,
  ) : Nat {
    var currentId = nextAlertId;
    zones.forEach(func(z : GardenTypes.Zone) {
      if (z.soilMoisturePct < z.moistureAlertThreshold) {
        // Only add if no existing unread alert for this zone
        let existing = alerts.find(func(a : AlertTypes.Alert) : Bool {
          a.userId == userId and not a.read and (
            switch (a.kind) {
              case (#lowMoisture({ zoneId })) zoneId == z.id;
              case (_) false;
            }
          )
        });
        switch (existing) {
          case null {
            let alert : AlertTypes.Alert = {
              id = currentId;
              userId = userId;
              kind = #lowMoisture({ zoneId = z.id; currentPct = z.soilMoisturePct });
              createdAt = now;
              var read = false;
            };
            alerts.add(alert);
            currentId += 1;
          };
          case (?_) {};
        };
      };
    });
    currentId;
  };

  public func checkOverdueAlerts(
    alerts : List.List<AlertTypes.Alert>,
    zones : List.List<GardenTypes.Zone>,
    nextAlertId : Nat,
    userId : Common.UserId,
    now : Common.Timestamp,
    overdueThresholdDays : Nat,
  ) : Nat {
    let thresholdNs = overdueThresholdDays * oneDayNs;
    var currentId = nextAlertId;
    zones.forEach(func(z : GardenTypes.Zone) {
      let isOverdue = switch (z.lastWateredAt) {
        case (?last) (now - last) > thresholdNs;
        case null true; // never watered
      };
      if (isOverdue) {
        let existing = alerts.find(func(a : AlertTypes.Alert) : Bool {
          a.userId == userId and not a.read and (
            switch (a.kind) {
              case (#notWateredInDays({ zoneId })) zoneId == z.id;
              case (_) false;
            }
          )
        });
        switch (existing) {
          case null {
            let daysSince = switch (z.lastWateredAt) {
              case (?last) ((now - last) / oneDayNs).toNat();
              case null overdueThresholdDays + 1;
            };
            let alert : AlertTypes.Alert = {
              id = currentId;
              userId = userId;
              kind = #notWateredInDays({ zoneId = z.id; daysSince = daysSince });
              createdAt = now;
              var read = false;
            };
            alerts.add(alert);
            currentId += 1;
          };
          case (?_) {};
        };
      };
    });
    currentId;
  };

  public func toView(a : AlertTypes.Alert) : AlertTypes.AlertView {
    { id = a.id; userId = a.userId; kind = a.kind; createdAt = a.createdAt; read = a.read };
  };
};
