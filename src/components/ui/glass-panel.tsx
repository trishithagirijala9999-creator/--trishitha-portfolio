import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  intensity?: "low" | "medium" | "high";
}

export function GlassPanel({
  className,
  intensity = "medium",
  children,
  ...props
}: GlassPanelProps) {
  const intensityClasses = {
    low: "bg-white/70 backdrop-blur-sm border border-[#E8E8F0]/80 shadow-subtle",
    medium: "bg-white/85 backdrop-blur-md border border-[#E8E8F0] shadow-card",
    high: "bg-white/95 backdrop-blur-lg border border-[#E8E8F0] shadow-float-nav",
  };

  return (
    <div
      className={cn(
        "rounded-2xl transition-all duration-300",
        intensityClasses[intensity],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
