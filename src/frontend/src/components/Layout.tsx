import { useState } from "react";
import { Header } from "./Header";
import { Onboarding } from "./Onboarding";
import { Sidebar } from "./Sidebar";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main column */}
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          onProfileClick={() => setProfileOpen(true)}
        />

        <main className="flex-1 overflow-y-auto bg-background">
          <div className="min-h-full">{children}</div>
        </main>
      </div>

      {/* Onboarding modal — also acts as settings when forceOpen */}
      <Onboarding
        forceOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
      />
    </div>
  );
}
