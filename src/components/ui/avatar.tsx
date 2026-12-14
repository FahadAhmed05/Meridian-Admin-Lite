import * as React from "react";
import { cn } from "@/lib/utils";

function Avatar({
  className,
  name,
  size = "md",
}: {
  className?: string;
  name: string;
  size?: "sm" | "md" | "lg";
}) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const sizes = { sm: "h-7 w-7 text-[11px]", md: "h-9 w-9 text-xs", lg: "h-11 w-11 text-sm" };
  return (
    <span
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center rounded-full bg-primary/10 font-semibold text-primary ring-1 ring-inset ring-primary/20",
        sizes[size],
        className,
      )}
      aria-label={name}
    >
      {initials}
    </span>
  );
}

export { Avatar };
