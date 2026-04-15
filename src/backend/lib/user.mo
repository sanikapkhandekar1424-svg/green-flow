import Types "../types/user";
import Common "../types/common";
import List "mo:core/List";

module {
  public func getProfile(
    profiles : List.List<Types.UserProfile>,
    userId : Common.UserId,
  ) : ?Types.UserProfileView {
    switch (profiles.find(func(p : Types.UserProfile) : Bool { p.id == userId })) {
      case (?p) ?toView(p);
      case null null;
    };
  };

  public func upsertProfile(
    profiles : List.List<Types.UserProfile>,
    userId : Common.UserId,
    location : Text,
    preferredGardenType : Types.GardenType,
    costPer1000L : Float,
  ) : () {
    switch (profiles.find(func(p : Types.UserProfile) : Bool { p.id == userId })) {
      case (?p) {
        p.location := location;
        p.preferredGardenType := preferredGardenType;
        p.costPer1000L := costPer1000L;
      };
      case null {
        profiles.add({
          id = userId;
          var location = location;
          var preferredGardenType = preferredGardenType;
          var costPer1000L = costPer1000L;
          var onboardingComplete = false;
        });
      };
    };
  };

  public func completeOnboarding(
    profiles : List.List<Types.UserProfile>,
    userId : Common.UserId,
  ) : () {
    switch (profiles.find(func(p : Types.UserProfile) : Bool { p.id == userId })) {
      case (?p) { p.onboardingComplete := true };
      case null {};
    };
  };

  public func toView(profile : Types.UserProfile) : Types.UserProfileView {
    {
      id = profile.id;
      location = profile.location;
      preferredGardenType = profile.preferredGardenType;
      costPer1000L = profile.costPer1000L;
      onboardingComplete = profile.onboardingComplete;
    };
  };
};
