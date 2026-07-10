"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Globe, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 20));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled ? "bg-white/90 py-3 shadow-sm backdrop-blur-xl" : "bg-transparent py-4 sm:py-5"
        )}
      >
        <div className="container-max flex items-center justify-between gap-4">
          <Link
            href="#home"
            className="flex items-center gap-2.5 text-[17px] font-bold tracking-tight text-ink sm:text-lg"
            onClick={() => setOpen(false)}
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-ink sm:h-9 sm:w-9">
              <span className="absolute h-3.5 w-3.5 rounded-full border-2 border-white" />
              <span className="absolute h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            Dentiva
          </Link>

          <nav className="hidden items-center gap-5 xl:gap-8 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium text-ink/70 transition hover:text-ink xl:text-[14px]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-3.5 py-2 text-[13px] font-semibold text-ink backdrop-blur"
              aria-label="Language"
            >
              <Globe className="h-3.5 w-3.5" />
              EN
            </button>
            <Link
              href="#contact"
              className="rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-ink/90"
            >
              Sign In
            </Link>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <motion.div
        initial={false}
        animate={
          open
            ? { opacity: 1, y: 0, pointerEvents: "auto" as const }
            : { opacity: 0, y: -8, pointerEvents: "none" as const }
        }
        className="fixed inset-x-4 top-[4.5rem] z-40 rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-black/5 lg:hidden"
      >
        <ul className="space-y-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-[15px] font-medium text-ink hover:bg-sky-soft"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-black/10 px-4 py-3 text-sm font-semibold"
          >
            <Globe className="h-4 w-4" />
            EN
          </button>
          <Link
            href="#contact"
            onClick={() => setOpen(false)}
            className="flex flex-1 items-center justify-center rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white"
          >
            Sign In
          </Link>
        </div>
      </motion.div>

      {open && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/20 lg:hidden"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
