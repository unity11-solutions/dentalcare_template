"use client";

import { TRUST_STATS } from "@/lib/constants";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { Reveal } from "@/components/shared/Reveal";

export function TrustBar() {
  return (
    <section className="section-pad py-8 sm:py-10 md:py-12" aria-label="Clinic statistics">
      <div className="container-max">
        <Reveal>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-0">
            {TRUST_STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center justify-center px-2 text-center md:px-6 ${
                  index < TRUST_STATS.length - 1
                    ? "md:border-r md:border-black/10"
                    : ""
                }`}
              >
                <p className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl md:text-5xl">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-[12px] text-muted sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
