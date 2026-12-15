"use client";

import Link from "next/link";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-transparent">
      <div className="mx-auto max-w-[1480px] px-4 pt-20 pb-8 sm:px-6 lg:px-8">
        {/* Top CTA Block */}
        <div className="relative flex flex-col items-center text-center">
          <div className="mb-8 h-[160px] w-[130px] overflow-hidden rounded-xl border border-white/10 sm:h-[200px] sm:w-[160px]">
            <img
              src="https://framerusercontent.com/images/u6Idk7qL4dVIYM1Dq4mj29hIpaM.jpg"
              alt="Greyola Portrait"
              className="h-full w-full object-cover"
            />
          </div>

          <h2 className="font-display text-[11vw] sm:text-[9vw] lg:text-[120px] font-semibold uppercase leading-[0.9] tracking-[-0.03em] text-white">
            Let&apos;S WORK
            <br />
            TOGETHER
          </h2>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center justify-center rounded-full border border-white/50 bg-transparent px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
          >
            CONTACT NOW
          </Link>
        </div>

        {/* Middle Info Grid */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-white/[0.08] pt-12 md:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-white">
              BASED IN Los Angeles,
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.06em] text-white/60">
              CALIFORNIA
            </p>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.06em] text-white">
              DIgital Designer
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.06em] text-white/60">
              + Framer Developer
            </p>
          </div>

          <div>
            <p className="text-xs uppercase leading-relaxed tracking-[0.04em] text-white/70">
              BASED IN USA, I AM AN INNOVATIVE DESIGNER AND DIGITAL ARTIST. MY
              PASSION FOR MINIMALIST AESTHETICS, ELEGANT TYPOGRAPHY, AND
              INTUITIVE DESIGN IS EVIDENT IN MY WORK.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            {[
              { name: "Instagram", href: "https://instagram.com" },
              { name: "Dribbble", href: "https://dribbble.com" },
              { name: "Twitter", href: "https://twitter.com" },
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:text-[#ff462e]"
              >
                <span>{social.name}</span>
                <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs uppercase tracking-[0.08em] text-white/60 sm:flex-row">
          <span className="font-display font-semibold text-white">
            GREYOLa
          </span>
          <span>©2024 MANDRO DESIGN</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="text-white/70 transition-colors hover:text-white cursor-pointer"
          >
            Back To Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
