"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** Theme-aware colours for Recharts axes and grids. */
export function useChartColors() {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return {
    tick: dark ? "#a1a1aa" : "#71717a",
    grid: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
    cursor: dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)",
  };
}

export const CHART_COLORS = {
  primary: "var(--chart-1)",
  emerald: "var(--chart-2)",
  amber: "var(--chart-3)",
  violet: "var(--chart-4)",
  rose: "var(--chart-5)",
};

/** Shared tooltip styled with the design-system tokens. */
export function ChartTooltip({
  active,
  payload,
  label,
  formatter,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number | string; color?: string; dataKey?: string | number }>;
  label?: string | number;
  formatter?: (value: number | string, name: string) => string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-lg border bg-popover px-3 py-2 text-xs shadow-md">
      {label !== undefined && label !== "" ? (
        <p className="mb-1 font-semibold text-popover-foreground">{label}</p>
      ) : null}
      {payload.map((entry) => (
        <p key={String(entry.dataKey ?? entry.name)} className="flex items-center gap-2 text-muted-foreground">
          <span
            className="size-2 shrink-0 rounded-full"
            style={{ backgroundColor: entry.color ?? "var(--chart-1)" }}
          />
          <span>{entry.name}</span>
          <span className="ml-auto pl-3 font-medium text-popover-foreground">
            {formatter ? formatter(entry.value, entry.name) : entry.value}
          </span>
        </p>
      ))}
    </div>
  );
}

export function ChartCard({
  title,
  description,
  action,
  children,
  className,
  contentClassName,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
}) {
  return (
    <Card className={cn("min-w-0", className)}>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="space-y-1.5">
          <CardTitle>{title}</CardTitle>
          {description ? <CardDescription>{description}</CardDescription> : null}
        </div>
        {action}
      </CardHeader>
      <CardContent className={cn("pt-2", contentClassName)}>{children}</CardContent>
    </Card>
  );
}
