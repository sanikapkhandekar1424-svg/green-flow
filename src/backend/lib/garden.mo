import GardenTypes "../types/garden";
import Common "../types/common";
import List "mo:core/List";

module {
  public func listGardens(
    gardens : List.List<GardenTypes.Garden>,
    userId : Common.UserId,
  ) : [GardenTypes.GardenView] {
    gardens
      .filter(func(g : GardenTypes.Garden) : Bool { g.ownerId == userId })
      .map<GardenTypes.Garden, GardenTypes.GardenView>(func(g) { toGardenView(g) })
      .toArray();
  };

  public func getGarden(
    gardens : List.List<GardenTypes.Garden>,
    userId : Common.UserId,
    gardenId : Common.GardenId,
  ) : ?GardenTypes.GardenView {
    switch (
      gardens.find(func(g : GardenTypes.Garden) : Bool {
        g.id == gardenId and g.ownerId == userId
      })
    ) {
      case (?g) ?toGardenView(g);
      case null null;
    };
  };

  public func createGarden(
    gardens : List.List<GardenTypes.Garden>,
    nextId : Nat,
    userId : Common.UserId,
    input : GardenTypes.CreateGardenInput,
  ) : GardenTypes.GardenView {
    let garden : GardenTypes.Garden = {
      id = nextId;
      ownerId = userId;
      var name = input.name;
      var location = input.location;
    };
    gardens.add(garden);
    toGardenView(garden);
  };

  public func deleteGarden(
    gardens : List.List<GardenTypes.Garden>,
    userId : Common.UserId,
    gardenId : Common.GardenId,
  ) : () {
    let filtered = gardens.filter(func(g : GardenTypes.Garden) : Bool {
      not (g.id == gardenId and g.ownerId == userId)
    });
    gardens.clear();
    gardens.append(filtered);
  };

  public func listZones(
    zones : List.List<GardenTypes.Zone>,
    gardenId : Common.GardenId,
  ) : [GardenTypes.ZoneView] {
    zones
      .filter(func(z : GardenTypes.Zone) : Bool { z.gardenId == gardenId })
      .map<GardenTypes.Zone, GardenTypes.ZoneView>(func(z) { toZoneView(z) })
      .toArray();
  };

  public func getZone(
    zones : List.List<GardenTypes.Zone>,
    zoneId : Common.ZoneId,
  ) : ?GardenTypes.ZoneView {
    switch (zones.find(func(z : GardenTypes.Zone) : Bool { z.id == zoneId })) {
      case (?z) ?toZoneView(z);
      case null null;
    };
  };

  public func createZone(
    zones : List.List<GardenTypes.Zone>,
    nextId : Nat,
    input : GardenTypes.CreateZoneInput,
  ) : GardenTypes.ZoneView {
    let zone : GardenTypes.Zone = {
      id = nextId;
      gardenId = input.gardenId;
      var name = input.name;
      var zoneType = input.zoneType;
      var plantType = input.plantType;
      var soilType = input.soilType;
      var rootDepthCm = input.rootDepthCm;
      var soilMoisturePct = 50;
      var status = #idle;
      var lastWateredAt = null;
      var moistureAlertThreshold = input.moistureAlertThreshold;
    };
    zones.add(zone);
    toZoneView(zone);
  };

  public func updateZone(
    zones : List.List<GardenTypes.Zone>,
    zoneId : Common.ZoneId,
    input : GardenTypes.UpdateZoneInput,
  ) : ?GardenTypes.ZoneView {
    switch (zones.find(func(z : GardenTypes.Zone) : Bool { z.id == zoneId })) {
      case (?z) {
        z.name := input.name;
        z.zoneType := input.zoneType;
        z.plantType := input.plantType;
        z.soilType := input.soilType;
        z.rootDepthCm := input.rootDepthCm;
        z.moistureAlertThreshold := input.moistureAlertThreshold;
        ?toZoneView(z);
      };
      case null null;
    };
  };

  public func deleteZone(
    zones : List.List<GardenTypes.Zone>,
    zoneId : Common.ZoneId,
  ) : () {
    let filtered = zones.filter(func(z : GardenTypes.Zone) : Bool { z.id != zoneId });
    zones.clear();
    zones.append(filtered);
  };

  public func updateZoneMoisture(
    zones : List.List<GardenTypes.Zone>,
    zoneId : Common.ZoneId,
    moisturePct : Nat,
  ) : () {
    switch (zones.find(func(z : GardenTypes.Zone) : Bool { z.id == zoneId })) {
      case (?z) {
        z.soilMoisturePct := moisturePct;
      };
      case null {};
    };
  };

  public func toGardenView(g : GardenTypes.Garden) : GardenTypes.GardenView {
    { id = g.id; ownerId = g.ownerId; name = g.name; location = g.location };
  };

  public func toZoneView(z : GardenTypes.Zone) : GardenTypes.ZoneView {
    {
      id = z.id;
      gardenId = z.gardenId;
      name = z.name;
      zoneType = z.zoneType;
      plantType = z.plantType;
      soilType = z.soilType;
      rootDepthCm = z.rootDepthCm;
      soilMoisturePct = z.soilMoisturePct;
      status = z.status;
      lastWateredAt = z.lastWateredAt;
      moistureAlertThreshold = z.moistureAlertThreshold;
    };
  };
};
