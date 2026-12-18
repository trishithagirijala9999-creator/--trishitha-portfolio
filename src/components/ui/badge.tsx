import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "violet" | "blue" | "subtle" | "outline" | "green";
  size?: "sm" | "md";
  dot?: boolean;
}

export function Badge({
  className,
  variant = "blue",
  size = "md",
  dot = false,
  children,
  ...props
}: BadgeProps) {
  const sizeClasses = {
    sm: "px-2.5 py-0.5 text-xs",
    md: "px-3 py-1 text-xs",
  };

  const variantClasses = {
    violet: "bg-blue-50 text-blue-700 border border-blue-200 font-medium",
    blue: "bg-blue-50 text-blue-700 border border-blue-200 font-medium",
    subtle: "bg-gray-100 text-gray-700 border border-gray-200 font-medium",
    outline: "bg-white text-gray-800 border border-gray-300 font-medium",
    green: "bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md tracking-normal select-none transition-colors",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            variant === "green" ? "bg-emerald-500" : "bg-blue-600"
          )}
        />
      )}
      {children}
    </span>
  );
}
