"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { CLINIC_FEATURES, IMAGES } from "@/lib/constants";
import { Reveal } from "@/components/shared/Reveal";

export function ClinicExperience() {
  return (
    <section
      className="section-pad"
      aria-labelledby="experience-heading"
    >
      <div className="container-max">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem]">
                <Image
                  src={IMAGES.clinicLobby}
                  alt="Dentiva clinic lobby"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-[1.35rem] sm:rounded-[1.5rem]">
                <Image
                  src={IMAGES.clinicCare}
                  alt="Patient care at Dentiva"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 45vw, 22vw"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-[1.35rem] sm:rounded-[1.5rem]">
                <Image
                  src={IMAGES.clinicRoom}
                  alt="Treatment room"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 45vw, 22vw"
                />
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary sm:text-xs">
                Clinic Experience
              </p>
              <h2
                id="experience-heading"
                className="text-[1.75rem] font-bold leading-[1.15] tracking-[-0.03em] text-ink sm:text-3xl md:text-4xl"
              >
                A calmer way to visit the dentist
              </h2>
              <p className="mt-3 max-w-md text-[13px] leading-relaxed text-muted sm:mt-4 sm:text-[15px]">
                Every Dentiva studio is designed for comfort — soft lighting,
                private suites, and technology that makes treatment clearer and
                gentler.
              </p>
            </Reveal>

            <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2">
              {CLINIC_FEATURES.map((feature, index) => (
                <Reveal key={feature.title} delay={index * 0.06}>
                  <div className="rounded-[1.25rem] bg-[#f3f8fb] p-4 sm:rounded-[1.35rem] sm:p-5">
                    <div className="mb-2 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
                      <h3 className="text-[14px] font-bold text-ink sm:text-[15px]">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="text-[12px] leading-relaxed text-muted sm:text-[13px]">
                      {feature.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
