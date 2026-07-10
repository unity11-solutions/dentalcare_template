"use client";

import Image from "next/image";
import { SERVICES } from "@/lib/constants";
import { Reveal } from "@/components/shared/Reveal";

export function Services() {
  return (
    <section
      id="services"
      className="section-pad pt-2 sm:pt-4"
      aria-labelledby="services-heading"
    >
      <div className="container-max">
        <Reveal>
          <div className="overflow-hidden rounded-[1.75rem] bg-charcoal px-5 py-10 sm:rounded-[2.25rem] sm:px-8 sm:py-12 md:rounded-[2.75rem] md:px-10 md:py-14 lg:px-14">
            <div className="mb-8 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between md:gap-10">
              <h2
                id="services-heading"
                className="max-w-xl text-[1.75rem] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-3xl md:text-4xl lg:text-[2.75rem]"
              >
                We specialize in you, whatever your specialty
              </h2>
              <p className="max-w-md text-[13px] leading-relaxed text-white/55 sm:text-[15px] md:text-right">
                From preventive care to advanced restorations, every treatment is
                tailored to your comfort, goals, and long-term oral health.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {SERVICES.map((service, index) => (
                <Reveal key={service.title} delay={index * 0.08}>
                  <article className="group">
                    <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-[1.25rem] sm:rounded-[1.5rem]">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/50 sm:text-sm">
                      {service.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
