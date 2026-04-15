import Common "common";

module {
  public type SoilType = {
    #sandy;
    #loamy;
    #clay;
    #peaty;
    #chalky;
    #silty;
  };

  public type ZoneType = {
    #container;
    #raisedBed;
    #inGroundBed;
  };

  public type ZoneStatus = {
    #idle;
    #watering;
    #skipped;
  };

  public type Garden = {
    id : Common.GardenId;
    ownerId : Common.UserId;
    var name : Text;
    var location : Text;
  };

  public type Zone = {
    id : Common.ZoneId;
    gardenId : Common.GardenId;
    var name : Text;
    var zoneType : ZoneType;
    var plantType : Text;
    var soilType : SoilType;
    var rootDepthCm : Nat;
    var soilMoisturePct : Nat; // 0-100
    var status : ZoneStatus;
    var lastWateredAt : ?Common.Timestamp;
    var moistureAlertThreshold : Nat; // default 30
  };

  // Shared API views
  public type GardenView = {
    id : Common.GardenId;
    ownerId : Common.UserId;
    name : Text;
    location : Text;
  };

  public type ZoneView = {
    id : Common.ZoneId;
    gardenId : Common.GardenId;
    name : Text;
    zoneType : ZoneType;
    plantType : Text;
    soilType : SoilType;
    rootDepthCm : Nat;
    soilMoisturePct : Nat;
    status : ZoneStatus;
    lastWateredAt : ?Common.Timestamp;
    moistureAlertThreshold : Nat;
  };

  public type CreateGardenInput = {
    name : Text;
    location : Text;
  };

  public type CreateZoneInput = {
    gardenId : Common.GardenId;
    name : Text;
    zoneType : ZoneType;
    plantType : Text;
    soilType : SoilType;
    rootDepthCm : Nat;
    moistureAlertThreshold : Nat;
  };

  public type UpdateZoneInput = {
    name : Text;
    zoneType : ZoneType;
    plantType : Text;
    soilType : SoilType;
    rootDepthCm : Nat;
    moistureAlertThreshold : Nat;
  };
};
