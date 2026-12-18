"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function Footer({ compact = false }: { compact?: boolean }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 bg-transparent">
      <div
        className={`mx-auto max-w-[1480px] px-4 pb-8 sm:px-6 lg:px-8 ${
          compact ? "pt-6 sm:pt-10" : "pt-20 sm:pt-28"
        }`}
      >
        {!compact && (
          <>
            {/* Top CTA Block */}
            <div className="flex flex-col items-center text-center">
          <h2 className="font-display text-5xl sm:text-7xl lg:text-[116px] font-semibold uppercase leading-[0.9] tracking-[0.01em] text-white">
            Let&apos;S WORK
            <br />
            TOGETHER
          </h2>

          <Link
            href="/contact"
            className="font-display mt-8 inline-flex items-center justify-center rounded-full bg-white px-9 py-4 text-[15px] sm:text-[18px] font-semibold uppercase leading-[20px] tracking-[0px] text-black transition-all duration-300 hover:bg-[#ff462e] hover:text-white"
          >
            CONTACT NOW
          </Link>
        </div>

        {/* Middle Row: Location | Portrait | Role */}
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-3 sm:mt-20">
          <div className="text-center">
            <p className="font-display text-[13px] font-semibold uppercase leading-snug tracking-[0.8px] text-white">
              BASED IN LOS ANGELES,
            </p>
            <p className="font-display mt-1 text-[13px] font-medium uppercase leading-snug tracking-[0.8px] text-white/50">
              CALIFORNIA
            </p>
          </div>

          <div className="mx-auto w-[260px] sm:w-[330px] overflow-hidden rounded-2xl bg-[#161616]">
            <img
              src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85"
              alt="Klyro Studio Director"
              className="h-[360px] sm:h-[460px] w-full object-cover object-center"
            />
          </div>

          <div className="text-center">
            <p className="font-display text-[13px] font-semibold uppercase leading-snug tracking-[0.8px] text-white">
              FILM PRODUCTION
            </p>
            <p className="font-display mt-1 text-[13px] font-medium uppercase leading-snug tracking-[0.8px] text-white/50">
              + PHOTOGRAPHY STUDIO
            </p>
          </div>
        </div>

        {/* Centered Bio + Social Links */}
        <div className="mx-auto mt-14 max-w-4xl text-center sm:mt-16">
          <p className="font-display text-lg sm:text-xl font-semibold uppercase leading-relaxed tracking-[0.02em] text-white">
            BASED IN LOS ANGELES, KLYRO IS AN INDEPENDENT FILM PRODUCTION AND
            PHOTOGRAPHY STUDIO. WE CRAFT CINEMATIC COMMERCIALS, MUSIC VIDEOS, AND
            HIGH-CONTRAST EDITORIAL STILLS.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-8">
            {[
              { name: "Instagram", href: "https://instagram.com" },
              { name: "Vimeo", href: "https://vimeo.com" },
              { name: "YouTube", href: "https://youtube.com" },
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-display text-lg sm:text-xl font-bold uppercase tracking-[0.06em] text-white transition-colors hover:text-[#ff462e]"
              >
                <span>{social.name}</span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </div>
          </>
        )}

        {/* Giant Full-Width GREYOLA Wordmark */}
        <div className={compact ? "mt-6 sm:mt-10" : "mt-16 sm:mt-20"}>
          <svg
            viewBox="0 0 1420 235"
            className="w-full h-auto overflow-visible select-none"
            aria-label="KLYRO"
          >
            <foreignObject
              width="100%"
              height="100%"
              style={{ overflow: "visible" }}
            >
              <div className="flex h-full w-full items-center justify-center">
                <span
                  className="font-display font-semibold uppercase text-center text-white whitespace-nowrap"
                  style={{
                    fontSize: "296px",
                    lineHeight: "80%",
                    letterSpacing: "-4px",
                  }}
                >
                  KLYRO
                </span>
              </div>
            </foreignObject>
          </svg>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-2 flex items-center justify-between pt-2 font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.06em] text-white">
          <span>©2025 KLYRO STUDIO</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="transition-colors hover:text-[#ff462e] cursor-pointer"
          >
            Back To Top
          </button>
        </div>
      </div>
    </footer>
  );
}
