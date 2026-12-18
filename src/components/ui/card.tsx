"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

export interface CardProps
  extends Omit<HTMLMotionProps<"div">, "children"> {
  children?: React.ReactNode;
  interactive?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      interactive = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <motion.div
        ref={ref}
        whileHover={interactive ? { y: -2 } : undefined}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className={cn(
          "rounded-xl bg-white border border-gray-200 shadow-sm transition-all duration-200 p-6",
          interactive && "cursor-pointer hover:shadow hover:border-gray-300",
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = "Card";
