import { Link } from "@tanstack/react-router";
import {
  Bell,
  ChevronDown,
  Droplets,
  LogIn,
  LogOut,
  Menu,
  User,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useListAlerts } from "../hooks/useBackend";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface HeaderProps {
  onMenuClick: () => void;
  onProfileClick: () => void;
}

export function Header({ onMenuClick, onProfileClick }: HeaderProps) {
  const { isAuthenticated, isLoading, principalId, login, logout } = useAuth();
  const { data: alerts } = useListAlerts();
  const unreadCount = alerts?.filter((a) => !a.read).length ?? 0;

  const shortId = principalId
    ? `${principalId.slice(0, 5)}…${principalId.slice(-3)}`
    : null;

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 bg-card border-b border-border px-4 md:px-6 shadow-xs">
      {/* Mobile menu trigger */}
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden h-9 w-9 shrink-0"
        onClick={onMenuClick}
        aria-label="Open sidebar"
        data-ocid="header.menu_button"
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Mobile logo */}
      <div className="flex items-center gap-2 lg:hidden">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
          <Droplets
            className="h-3.5 w-3.5 text-primary-foreground"
            strokeWidth={2.5}
          />
        </div>
        <span className="font-display font-bold text-base text-foreground">
          Green Flow
        </span>
      </div>

      <div className="flex-1" />

      {/* Alerts bell */}
      <Link to="/alerts" data-ocid="header.alerts_link" className="relative">
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 relative"
          aria-label="View alerts"
        >
          <Bell className="h-4.5 w-4.5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-4.5 min-w-4.5 px-1 text-[9px] leading-none"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </Link>

      {/* Auth controls */}
      {!isAuthenticated ? (
        <Button
          size="sm"
          onClick={() => login()}
          disabled={isLoading}
          data-ocid="header.login_button"
          className="gap-2"
        >
          <LogIn className="h-4 w-4" />
          {isLoading ? "Connecting…" : "Sign In"}
        </Button>
      ) : (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="gap-2 h-9 px-2 rounded-lg hover:bg-muted"
              data-ocid="header.user_menu_button"
            >
              <Avatar className="h-7 w-7">
                <AvatarFallback className="bg-primary/15 text-primary text-xs font-semibold">
                  {shortId?.slice(0, 2).toUpperCase() ?? "GF"}
                </AvatarFallback>
              </Avatar>
              <span className="hidden sm:block text-sm font-medium max-w-24 truncate">
                {shortId}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <div className="px-3 py-2">
              <p className="text-xs text-muted-foreground">Signed in as</p>
              <p className="text-sm font-medium truncate">{shortId}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="gap-2"
              onClick={onProfileClick}
              data-ocid="header.profile_item"
            >
              <User className="h-4 w-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="gap-2 text-destructive focus:text-destructive"
              onClick={() => logout()}
              data-ocid="header.logout_button"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </header>
  );
}
