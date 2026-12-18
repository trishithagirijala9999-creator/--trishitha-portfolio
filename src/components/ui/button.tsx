"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  children?: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "soft";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: "px-3.5 py-1.5 text-xs font-medium",
      md: "px-5 py-2.5 text-sm font-medium",
      lg: "px-6 py-3 text-base font-semibold",
    };

    const variantClasses = {
      primary:
        "bg-blue-600 text-white hover:bg-blue-700 shadow-sm border border-transparent",
      secondary:
        "bg-white text-gray-800 hover:text-blue-600 border border-gray-300 hover:border-gray-400 hover:bg-gray-50 shadow-sm",
      outline:
        "bg-transparent text-gray-800 border border-gray-300 hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50/50",
      soft:
        "bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200",
      ghost:
        "bg-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-transparent",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={disabled ? undefined : { y: -1 }}
        whileTap={disabled ? undefined : { y: 0 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        disabled={disabled}
        className={cn(
          "relative inline-flex items-center justify-center rounded-lg transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed group select-none",
          sizeClasses[size],
          variantClasses[variant],
          className
        )}
        {...props}
      >
        <span className="flex items-center gap-2">{children}</span>
      </motion.button>
    );
  }
);

Button.displayName = "Button";
