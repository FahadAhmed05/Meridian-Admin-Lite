"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { Bell, CheckCheck, Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { notifications } from "@/lib/mock-data";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const TITLES: Record<string, { title: string; subtitle: string }> = {
  "/": { title: "Analytics", subtitle: "Overview of revenue, traffic and orders" },
};

export function Topbar({
  collapsed,
  onToggleCollapse,
  onOpenMobile,
}: {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onOpenMobile: () => void;
}) {
  const pathname = usePathname();
  const page = TITLES[pathname] ?? TITLES["/"];
  const [items, setItems] = React.useState(notifications);
  const unread = items.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-1 border-b bg-background/80 px-2 backdrop-blur sm:gap-2 sm:px-6">
      <Button variant="ghost" size="icon" className="size-8 shrink-0 sm:size-9 md:hidden" onClick={onOpenMobile} aria-label="Open menu">
        <Menu className="size-5" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="hidden md:inline-flex"
        onClick={onToggleCollapse}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-5" />}
      </Button>

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-[15px] font-semibold leading-tight sm:text-lg">{page.title}</h1>
        <p className="hidden truncate text-xs text-muted-foreground sm:block">{page.subtitle}</p>
      </div>

      <ThemeToggle />

      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="ghost" size="icon" className="relative size-8 shrink-0 sm:size-9" aria-label="Notifications">
            <Bell className="size-4" />
            {unread > 0 && (
              <span className="absolute right-1.5 top-1.5 flex size-2 rounded-full bg-destructive ring-2 ring-background" />
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-80">
          <DropdownMenuLabel className="flex items-center justify-between">
            <span>Notifications</span>
            {unread > 0 && (
              <button
                type="button"
                onClick={() => setItems((prev) => prev.map((n) => ({ ...n, read: true })))}
                className="inline-flex items-center gap-1 text-[11px] font-medium normal-case text-primary hover:underline"
              >
                <CheckCheck className="size-3.5" /> Mark all read
              </button>
            )}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {items.map((n) => (
            <DropdownMenuItem
              key={n.id}
              className="flex-col items-start gap-0.5 whitespace-normal py-2"
              onSelect={() => setItems((prev) => prev.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}
            >
              <span className={cn("flex w-full items-center gap-2 text-sm", !n.read && "font-semibold")}>
                {n.title}
                {!n.read && <span className="ml-auto size-1.5 shrink-0 rounded-full bg-primary" />}
              </span>
              <span className="text-xs text-muted-foreground">{n.body}</span>
              <span className="text-[11px] text-muted-foreground/70">{n.time}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="flex items-center gap-2.5 py-1 pl-1 pr-1 sm:ml-1 sm:border-l sm:pl-3">
        <Avatar name="Alex Morgan" />
        <span className="hidden leading-tight lg:block">
          <span className="block text-left text-sm font-medium">Alex Morgan</span>
          <span className="block text-left text-xs text-muted-foreground">Demo account</span>
        </span>
      </div>
    </header>
  );
}
