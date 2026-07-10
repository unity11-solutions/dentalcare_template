"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FloatingCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  rotate?: number;
}

export function FloatingCard({
  children,
  className,
  delay = 0,
  duration = 5,
  y = 12,
  rotate = 0,
}: FloatingCardProps) {
  return (
    <motion.div
      className={cn(className)}
      animate={{
        y: [0, -y, 0],
        rotate: [0, rotate, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileHover={{ scale: 1.04, y: -4 }}
    >
      {children}
    </motion.div>
  );
}
