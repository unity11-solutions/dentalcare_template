"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";
import { DOCTORS } from "@/lib/constants";
import { Reveal } from "@/components/shared/Reveal";

export function Doctors() {
  return (
    <section
      id="doctors"
      className="section-pad"
      aria-labelledby="doctors-heading"
    >
      <div className="container-max">
        <Reveal className="mb-8 flex flex-col gap-3 sm:mb-10 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary sm:text-xs">
              Our Specialists
            </p>
            <h2
              id="doctors-heading"
              className="text-[1.75rem] font-bold leading-[1.15] tracking-[-0.03em] text-ink sm:text-3xl md:text-4xl"
            >
              Meet the doctors behind every confident smile
            </h2>
          </div>
          <p className="max-w-sm text-[13px] leading-relaxed text-muted sm:text-[15px] md:text-right">
            Board-certified clinicians focused on gentle care, precision, and
            results that feel natural.
          </p>
        </Reveal>

        {/* Mobile snap · Desktop grid */}
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0">
          {DOCTORS.map((doctor, index) => (
            <Reveal
              key={doctor.name}
              delay={index * 0.08}
              className="min-w-[78%] max-w-[300px] shrink-0 sm:min-w-[60%] md:min-w-0 md:max-w-none"
            >
              <motion.article
                whileHover={{ y: -6 }}
                className="overflow-hidden rounded-[1.5rem] bg-white shadow-[0_16px_40px_rgba(15,40,60,0.08)] ring-1 ring-black/[0.04] sm:rounded-[1.75rem]"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 768px) 78vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-white/70 sm:text-xs">
                      {doctor.role}
                    </p>
                    <h3 className="mt-0.5 text-lg font-bold sm:text-xl">
                      {doctor.name}
                    </h3>
                    <p className="mt-1 text-[12px] text-white/75 sm:text-sm">
                      {doctor.focus} · {doctor.experience}
                    </p>
                    <div className="mt-2 flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${
                            i < Math.floor(doctor.rating)
                              ? "fill-amber-400 text-amber-400"
                              : "text-white/30"
                          }`}
                        />
                      ))}
                      <span className="ml-1 text-xs font-semibold">
                        {doctor.rating}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-3.5 sm:p-4">
                  <Link
                    href="#contact"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ink text-[13px] font-semibold text-white transition hover:bg-ink/90"
                  >
                    Book with {doctor.name.split(" ")[1]}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
