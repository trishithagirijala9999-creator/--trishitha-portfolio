import * as React from "react";
import { cn } from "@/lib/utils";

export interface GradientTextProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  gradient?: "violet-blue" | "blue-violet" | "violet-solid";
}

export function GradientText({
  className,
  children,
  ...props
}: GradientTextProps) {
  return (
    <span
      className={cn("text-blue-600 font-semibold inline-block", className)}
      {...props}
    >
      {children}
    </span>
  );
}
