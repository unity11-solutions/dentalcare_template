"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  className?: string;
  duration?: number;
}

export function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  decimals = 0,
  className,
  duration = 2.2,
}: AnimatedCounterProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {inView ? (
        <CountUp end={end} decimals={decimals} duration={duration} />
      ) : (
        0
      )}
      {suffix}
    </span>
  );
}
