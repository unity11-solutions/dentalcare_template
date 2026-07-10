"use client";

import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";

export function DiscountPlan() {
  return (
    <section
      id="discount"
      className="section-pad"
      aria-labelledby="discount-heading"
    >
      <div className="container-max">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <Reveal>
            <h2
              id="discount-heading"
              className="max-w-lg text-[1.75rem] font-bold leading-[1.15] tracking-[-0.03em] text-ink sm:text-3xl md:text-4xl lg:text-[2.6rem]"
            >
              Your Family&apos;s Dental Health Matters: Discover Our
              Budget-Friendly Discount Plan
            </h2>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-muted sm:mt-5 sm:text-[15px]">
              Exclusive member savings designed for families — keep every smile
              healthy without stretching your budget. Flexible plans, clear
              pricing, premium care.
            </p>
            <Link
              href="#contact"
              className="mt-6 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition hover:bg-ink/90 sm:mt-8 sm:h-12 sm:px-6"
            >
              View Membership Plans
            </Link>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#cfe8f6] to-[#eaf5fb] p-7 sm:rounded-[2.25rem] sm:p-10 md:p-12">
              <div className="flex items-start justify-between gap-4">
                <p className="text-[4.5rem] font-extrabold leading-none tracking-[-0.05em] text-ink sm:text-[6rem] md:text-[7rem]">
                  80%
                </p>
                {/* Smiley doodle */}
                <svg
                  viewBox="0 0 80 80"
                  className="mt-2 h-14 w-14 text-ink/80 sm:h-16 sm:w-16"
                  fill="none"
                  aria-hidden
                >
                  <circle cx="40" cy="40" r="28" stroke="currentColor" strokeWidth="3" />
                  <circle cx="30" cy="34" r="3.5" fill="currentColor" />
                  <circle cx="50" cy="34" r="3.5" fill="currentColor" />
                  <path
                    d="M28 48c4 8 20 8 24 0"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <p className="mt-4 text-sm font-semibold text-ink sm:mt-6 sm:text-base">
                Exclusive Member Savings
              </p>
              <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-ink/60 sm:text-sm">
                Save 30% – 80% on select dental procedures with our family
                membership plan. Ask our team for today&apos;s offers.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
