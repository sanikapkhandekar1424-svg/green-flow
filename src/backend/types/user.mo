import Common "common";

module {
  public type GardenType = {
    #balcony;
    #rooftop;
    #communityPlot;
    #backyard;
    #indoor;
    #other : Text;
  };

  public type UserProfile = {
    id : Common.UserId;
    var location : Text; // city or coordinate string for weather lookup
    var preferredGardenType : GardenType;
    var costPer1000L : Float; // user-configurable water cost
    var onboardingComplete : Bool;
  };

  // Shared (API boundary) — no var fields
  public type UserProfileView = {
    id : Common.UserId;
    location : Text;
    preferredGardenType : GardenType;
    costPer1000L : Float;
    onboardingComplete : Bool;
  };
};
