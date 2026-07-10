"use client";

import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";

const REVIEWS = [
  {
    name: "Emily Watson",
    role: "Mayfair patient",
    text: "The clinic feels calm and premium. My checkup was thorough, gentle, and completely stress-free.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Michael Chen",
    role: "Chelsea patient",
    text: "From reception to treatment, everything felt polished. I finally look forward to dental visits.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Sarah Mitchell",
    role: "Canary Wharf patient",
    text: "Clear explanations, modern equipment, and a team that truly listens. Highly recommend Dentiva.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
] as const;

export function PatientStories() {
  return (
    <section className="section-pad pt-2" aria-labelledby="stories-heading">
      <div className="container-max">
        <Reveal className="mb-8 max-w-xl sm:mb-10 md:mx-auto md:mb-12 md:text-center">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary sm:text-xs">
            Patient Stories
          </p>
          <h2
            id="stories-heading"
            className="text-[1.75rem] font-bold leading-[1.15] tracking-[-0.03em] text-ink sm:text-3xl md:text-4xl"
          >
            Loved by families across our clinics
          </h2>
        </Reveal>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <Reveal key={review.name} delay={index * 0.08}>
              <article className="flex h-full flex-col rounded-[1.5rem] bg-white p-5 shadow-[0_14px_40px_rgba(15,40,60,0.07)] ring-1 ring-black/[0.04] sm:rounded-[1.75rem] sm:p-6">
                <Quote className="mb-3 h-6 w-6 text-primary/30" aria-hidden />
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="flex-1 text-[14px] leading-relaxed text-ink sm:text-[15px]">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full sm:h-11 sm:w-11">
                    <Image
                      src={review.image}
                      alt={review.name}
                      fill
                      className="object-cover"
                      sizes="44px"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">{review.name}</p>
                    <p className="text-[12px] text-muted">{review.role}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
