import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export function useAuth() {
  const { identity, login, clear, loginStatus } = useInternetIdentity();

  const isAuthenticated = loginStatus === "success" && identity !== null;
  const isLoading = loginStatus === "logging-in";
  const principalId = identity?.getPrincipal().toText() ?? null;

  return {
    identity,
    isAuthenticated,
    isLoading,
    loginStatus,
    principalId,
    login,
    logout: clear,
  };
}
