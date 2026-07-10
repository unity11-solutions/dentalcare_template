"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Search,
  X as XIcon,
  Share2,
} from "lucide-react";
import { FloatingCard } from "@/components/shared/FloatingCard";
import { ToothImplant } from "@/components/shared/ToothImplant";

const fade = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.08 * i,
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative pt-[4.5rem] sm:pt-24 lg:pt-28"
      aria-labelledby="hero-heading"
    >
      <div className="container-max">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-b from-[#cfe8f6] via-[#e3f2fa] to-[#f2f8fc] px-4 pb-10 pt-6 sm:rounded-[2.25rem] sm:px-6 sm:pb-12 sm:pt-8 md:rounded-[2.75rem] lg:min-h-[640px] lg:px-10 lg:pb-14 lg:pt-10 xl:min-h-[700px] xl:rounded-[3rem]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,_rgba(255,255,255,0.85)_0%,_transparent_60%)]" />

          {/* Top row */}
          <div className="relative z-20 flex flex-wrap items-start justify-between gap-3">
            <motion.span
              custom={0}
              variants={fade}
              initial="hidden"
              animate="show"
              className="glass-pill inline-flex rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-ink sm:text-xs"
            >
              Trusted Dental Care
            </motion.span>

            <motion.div
              custom={1}
              variants={fade}
              initial="hidden"
              animate="show"
              className="text-right text-[10px] leading-relaxed text-ink/65 sm:text-[12px]"
            >
              <p>
                <span className="font-semibold text-ink">July 29, 2023</span>
                <span className="mx-1.5 hidden sm:inline">|</span>
                <span className="block sm:inline"> London, UK</span>
              </p>
              <p>We&apos;re Open Clinic 09 AM – 18 PM</p>
            </motion.div>
          </div>

          {/* Giant watermark */}
          <div className="pointer-events-none absolute inset-x-0 top-[42%] z-0 -translate-y-1/2 text-center">
            <p className="hero-watermark select-none">Dentiva</p>
          </div>

          {/* Desktop composition */}
          <div className="relative z-10 mt-6 hidden lg:block">
            {/* Left headline */}
            <motion.h1
              id="hero-heading"
              custom={2}
              variants={fade}
              initial="hidden"
              animate="show"
              className="absolute left-0 top-[8%] z-20 max-w-[340px] text-[3.6rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-ink xl:max-w-[400px] xl:text-[4.25rem]"
            >
              Exceptional
              <br />
              <span className="font-semibold">Dental Care</span>
            </motion.h1>

            {/* Right headline */}
            <motion.p
              custom={3}
              variants={fade}
              initial="hidden"
              animate="show"
              className="absolute right-8 top-[12%] z-20 max-w-[280px] text-right text-[3.4rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-ink xl:right-12 xl:text-[4rem]"
            >
              &amp; Straight
              <br />
              Smile
            </motion.p>

            {/* Center tooth */}
            <div className="relative mx-auto h-[520px] w-[340px] xl:h-[560px] xl:w-[380px]">
              <ToothImplant className="absolute inset-0" />

              <FloatingCard
                delay={0.2}
                duration={5}
                y={8}
                className="absolute left-[-8%] top-[26%] z-30"
              >
                <span className="glass-pill rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-ink">
                  Root Canal Treatment
                </span>
              </FloatingCard>

              <FloatingCard
                delay={0.6}
                duration={5.4}
                y={10}
                className="absolute bottom-[28%] left-[-12%] z-30"
              >
                <span className="glass-pill rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-ink">
                  Dental Checkup
                </span>
              </FloatingCard>

              <FloatingCard
                delay={0.4}
                duration={4.8}
                y={9}
                className="absolute right-[-6%] top-[32%] z-30"
              >
                <span className="glass-pill rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-ink">
                  Implant Care
                </span>
              </FloatingCard>
            </div>

            {/* CTA + micro stat */}
            <motion.div
              custom={4}
              variants={fade}
              initial="hidden"
              animate="show"
              className="absolute bottom-[14%] left-0 z-20"
            >
              <Link
                href="#contact"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition hover:bg-ink/90"
              >
                Book Appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-5 max-w-[240px] text-[13px] leading-relaxed text-ink/60">
                <span className="font-bold text-ink">• 827+</span> Transform your
                smile quickly with our expert care
              </p>
            </motion.div>

            {/* Right stats */}
            <motion.div
              custom={5}
              variants={fade}
              initial="hidden"
              animate="show"
              className="absolute bottom-[18%] right-8 z-20 space-y-5 text-right xl:right-12"
            >
              <div>
                <p className="text-3xl font-extrabold tracking-tight text-ink">
                  170+
                </p>
                <p className="mt-0.5 text-xs text-ink/55">Performed surgeries</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold tracking-tight text-ink">
                  85%
                </p>
                <p className="mt-0.5 text-xs text-ink/55">Satisfied Clients</p>
              </div>
            </motion.div>
          </div>

          {/* Mobile / tablet composition */}
          <div className="relative z-10 mt-4 lg:hidden">
            <motion.h1
              custom={2}
              variants={fade}
              initial="hidden"
              animate="show"
              className="text-center text-[2.4rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink sm:text-5xl"
            >
              Exceptional
              <br />
              Dental Care
              <br />
              <span className="font-semibold">&amp; Straight Smile</span>
            </motion.h1>

            <div className="relative mx-auto mt-2 h-[340px] w-[230px] sm:h-[400px] sm:w-[280px]">
              <ToothImplant className="absolute inset-0" />
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <span className="glass-pill rounded-full px-3 py-1.5 text-[10px] font-semibold">
                Root Canal Treatment
              </span>
              <span className="glass-pill rounded-full px-3 py-1.5 text-[10px] font-semibold">
                Dental Checkup
              </span>
            </div>

            <div className="mt-6 flex flex-col items-center gap-5">
              <Link
                href="#contact"
                className="inline-flex h-12 w-full max-w-xs items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white"
              >
                Book Appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="max-w-xs text-center text-[12px] text-ink/60">
                <span className="font-bold text-ink">• 827+</span> Transform your
                smile quickly with our expert care
              </p>
              <div className="flex w-full max-w-sm justify-between gap-4 px-2">
                <div>
                  <p className="text-2xl font-extrabold text-ink">170+</p>
                  <p className="text-[11px] text-ink/55">Performed surgeries</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-extrabold text-ink">85%</p>
                  <p className="text-[11px] text-ink/55">Satisfied Clients</p>
                </div>
              </div>
            </div>
          </div>

          {/* Vertical rail */}
          <div className="absolute right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-full bg-ink px-2.5 py-4 text-white xl:flex">
            <button type="button" className="p-1.5 opacity-75 hover:opacity-100" aria-label="Close">
              <XIcon className="h-3.5 w-3.5" />
            </button>
            <button type="button" className="p-1.5 opacity-75 hover:opacity-100" aria-label="Search">
              <Search className="h-3.5 w-3.5" />
            </button>
            <button type="button" className="p-1.5 opacity-75 hover:opacity-100" aria-label="Location">
              <MapPin className="h-3.5 w-3.5" />
            </button>
            <button type="button" className="p-1.5 opacity-75 hover:opacity-100" aria-label="Social">
              <Share2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
