"use client";

import Link from "next/link";
import { NAV_LINKS, SERVICES } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white pb-8 pt-12 sm:pt-14" role="contentinfo">
      <div className="container-max">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="#home"
              className="inline-flex items-center gap-2.5 text-lg font-bold text-ink"
            >
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-ink">
                <span className="absolute h-3.5 w-3.5 rounded-full border-2 border-white" />
                <span className="absolute h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              Dentiva
            </Link>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-muted">
              Exceptional dental care & straight smiles — trusted by families in
              London.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-ink">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-muted transition hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-ink">Services</h3>
            <ul className="space-y-2">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <Link
                    href="#services"
                    className="text-[13px] text-muted transition hover:text-ink"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-ink">Contact</h3>
            <ul className="space-y-2 text-[13px] text-muted">
              <li>London, UK</li>
              <li>
                <a href="tel:+18005550123" className="hover:text-ink">
                  +1 (800) 555-0123
                </a>
              </li>
              <li>
                <a href="mailto:hello@dentiva.care" className="hover:text-ink">
                  hello@dentiva.care
                </a>
              </li>
              <li className="pt-1 font-semibold text-ink">Hours</li>
              <li>09 AM – 18 PM Daily</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-black/5 pt-5 text-[12px] text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Dentiva. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-ink">
              Privacy
            </Link>
            <Link href="#" className="hover:text-ink">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
