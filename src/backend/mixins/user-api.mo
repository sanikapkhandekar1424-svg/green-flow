import UserTypes "../types/user";
import Common "../types/common";
import UserLib "../lib/user";
import List "mo:core/List";

mixin (profiles : List.List<UserTypes.UserProfile>) {
  public shared ({ caller }) func getMyProfile() : async ?UserTypes.UserProfileView {
    UserLib.getProfile(profiles, caller);
  };

  public shared ({ caller }) func saveProfile(
    location : Text,
    preferredGardenType : UserTypes.GardenType,
    costPer1000L : Float,
  ) : async () {
    UserLib.upsertProfile(profiles, caller, location, preferredGardenType, costPer1000L);
  };

  public shared ({ caller }) func completeOnboarding() : async () {
    UserLib.completeOnboarding(profiles, caller);
  };
};
