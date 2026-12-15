"use client";

import * as React from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { cn } from "@/lib/utils";

const COLLAPSED_KEY = "meridian-sidebar-collapsed";
const COLLAPSED_EVENT = "meridian-sidebar-change";

function subscribeCollapsed(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(COLLAPSED_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(COLLAPSED_EVENT, onChange);
  };
}

function getCollapsed(): boolean {
  try {
    return window.localStorage.getItem(COLLAPSED_KEY) === "1";
  } catch {
    return false;
  }
}

function getServerCollapsed(): boolean {
  return false;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  // Persisted via useSyncExternalStore: the server and first client render use
  // the expanded default, so hydration matches; the stored value applies after.
  const collapsed = React.useSyncExternalStore(subscribeCollapsed, getCollapsed, getServerCollapsed);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const toggleCollapsed = React.useCallback(() => {
    try {
      window.localStorage.setItem(COLLAPSED_KEY, getCollapsed() ? "0" : "1");
    } catch {
      // Ignore storage failures.
    }
    window.dispatchEvent(new Event(COLLAPSED_EVENT));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <div
        className={cn(
          "flex min-h-screen flex-col transition-[margin] duration-200",
          collapsed ? "md:ml-16" : "md:ml-64",
        )}
      >
        <Topbar
          collapsed={collapsed}
          onToggleCollapse={toggleCollapsed}
          onOpenMobile={() => setMobileOpen(true)}
        />
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6">{children}</main>
        <footer className="border-t px-4 py-4 text-xs text-muted-foreground sm:px-6">
          Meridian Admin Lite — demo data is generated in the browser and never leaves your device.
        </footer>
      </div>
    </div>
  );
}
