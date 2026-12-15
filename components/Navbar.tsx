"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [time, setTime] = useState("04:13:47");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      setTime(formatted);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <header className="relative z-40 w-full bg-transparent border-b border-white/[0.08]">
        <div className="relative mx-auto flex max-w-[1480px] items-center justify-between px-4 py-7 sm:px-6 sm:py-8 lg:px-8">
          {/* Left: LOCAL/ Time */}
          <Link
            href="/"
            className="font-display flex items-center text-[15px] sm:text-[18px] font-medium leading-[28px] tracking-[0px] uppercase"
          >
            <span className="text-white/60">LOCAL/</span>
            <span className="text-white tabular-nums">{time}</span>
          </Link>

          {/* Center: :: Menu Toggle (dead center) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Navigation Menu"
            className="group absolute left-1/2 -translate-x-1/2 flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-white/10 cursor-pointer"
          >
            <div className="grid grid-cols-2 gap-2.5">
              <span
                className={`h-1 w-1 rounded-full bg-white transition-transform duration-300 ${
                  menuOpen ? "translate-x-[7px] translate-y-[7px]" : ""
                }`}
              />
              <span
                className={`h-1 w-1 rounded-full bg-white transition-transform duration-300 ${
                  menuOpen ? "-translate-x-[7px] translate-y-[7px]" : ""
                }`}
              />
              <span
                className={`h-1 w-1 rounded-full bg-white transition-transform duration-300 ${
                  menuOpen ? "translate-x-[7px] -translate-y-[7px]" : ""
                }`}
              />
              <span
                className={`h-1 w-1 rounded-full bg-white transition-transform duration-300 ${
                  menuOpen ? "-translate-x-[7px] -translate-y-[7px]" : ""
                }`}
              />
            </div>
          </button>

          {/* Right: CONTACT NOW pill */}
          <Link
            href="/contact"
            className="font-display inline-flex items-center justify-center rounded-full border-2 border-white bg-black px-7 py-3 text-[14px] sm:text-[18px] font-semibold leading-[20px] tracking-[0px] uppercase text-white transition-all duration-300 hover:bg-white hover:text-black"
          >
            CONTACT NOW
          </Link>
        </div>
      </header>

      {/* Fullscreen / Overlay Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0a0a0a]/98 backdrop-blur-xl px-5 py-6 sm:px-8 lg:px-10">
          <div className="mx-auto flex w-full max-w-[1480px] items-center justify-between">
            <span className="text-[13px] font-medium tracking-[0.06em] uppercase text-white/60">
              NAVIGATION
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="rounded-full border border-white/30 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              CLOSE
            </button>
          </div>

          <nav className="mx-auto flex w-full max-w-[1480px] flex-col gap-4">
            {[
              { label: "Home", href: "/" },
              { label: "Portfolio", href: "/#portfolio" },
              { label: "About", href: "/#about" },
              { label: "Services", href: "/#services" },
              { label: "Contact", href: "/contact" },
            ].map((item, idx) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-baseline gap-6 border-b border-white/10 pb-4 transition-colors hover:border-white/40"
              >
                <span className="text-xs font-medium text-white/40 tabular-nums">
                  0{idx + 1}
                </span>
                <span className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold uppercase tracking-tight text-white transition-transform duration-300 group-hover:translate-x-3 group-hover:text-[#ff462e]">
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="mx-auto flex w-full max-w-[1480px] items-center justify-between text-xs uppercase tracking-wider text-white/50">
            <span>Los Angeles, CA</span>
            <span>Hello@Greyola.design</span>
          </div>
        </div>
      )}
    </>
  );
}
