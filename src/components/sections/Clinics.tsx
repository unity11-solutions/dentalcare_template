"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, Phone, ArrowUpRight } from "lucide-react";
import { CLINICS } from "@/lib/constants";
import { Reveal } from "@/components/shared/Reveal";

export function Clinics() {
  return (
    <section
      id="clinics"
      className="section-pad bg-[#f7fafc]"
      aria-labelledby="clinics-heading"
    >
      <div className="container-max">
        <Reveal className="mb-8 max-w-xl sm:mb-10 md:mb-12">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary sm:text-xs">
            Our Clinics
          </p>
          <h2
            id="clinics-heading"
            className="text-[1.75rem] font-bold leading-[1.15] tracking-[-0.03em] text-ink sm:text-3xl md:text-4xl"
          >
            Modern studios across London
          </h2>
          <p className="mt-3 text-[13px] leading-relaxed text-muted sm:mt-4 sm:text-[15px]">
            Visit a Dentiva clinic near you — calm spaces, advanced technology,
            and the same premium standard of care.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLINICS.map((clinic, index) => (
            <Reveal key={clinic.name} delay={index * 0.08}>
              <article className="group overflow-hidden rounded-[1.5rem] bg-white shadow-[0_14px_40px_rgba(15,40,60,0.07)] ring-1 ring-black/[0.04] sm:rounded-[1.75rem]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={clinic.image}
                    alt={clinic.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold text-ink backdrop-blur sm:left-4 sm:top-4 sm:text-[11px]">
                    {clinic.tag}
                  </span>
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-lg font-bold text-ink sm:text-xl">
                    {clinic.name}
                  </h3>
                  <ul className="mt-3 space-y-2 text-[13px] text-muted">
                    <li className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {clinic.address}
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="h-4 w-4 shrink-0 text-primary" />
                      {clinic.hours}
                    </li>
                    <li className="flex items-center gap-2">
                      <Phone className="h-4 w-4 shrink-0 text-primary" />
                      <a href={`tel:${clinic.phone.replace(/\s/g, "")}`} className="hover:text-ink">
                        {clinic.phone}
                      </a>
                    </li>
                  </ul>
                  <Link
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink transition hover:text-primary"
                  >
                    Book this clinic
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
