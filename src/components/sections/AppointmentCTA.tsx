"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Calendar } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";

export function AppointmentCTA() {
  return (
    <section
      id="contact"
      className="section-pad pt-0"
      aria-labelledby="cta-heading"
    >
      <div className="container-max">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-charcoal px-5 py-12 text-center sm:rounded-[2.25rem] sm:px-10 sm:py-14 md:rounded-[2.75rem]">
            <div className="pointer-events-none absolute -left-10 top-0 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
            <div className="pointer-events-none absolute -right-10 bottom-0 h-48 w-48 rounded-full bg-sky/30 blur-3xl" />

            <motion.h2
              id="cta-heading"
              className="relative mx-auto max-w-xl text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-white sm:text-3xl md:text-4xl"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Book your smile consultation today
            </motion.h2>
            <p className="relative mx-auto mt-3 max-w-md text-[14px] text-white/55 sm:mt-4 sm:text-[15px]">
              Same-day appointments available. Our London clinic is open 09 AM –
              18 PM.
            </p>

            <div className="relative mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:items-center">
              <Link
                href="mailto:hello@dentiva.care"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink transition hover:bg-sky-soft"
              >
                <Calendar className="h-4 w-4" />
                Book Appointment
              </Link>
              <Link
                href="tel:+18005550123"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
