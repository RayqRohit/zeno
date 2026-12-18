"use client";

import { ArrowUpRight, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [time, setTime] = useState("04:13:47");
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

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

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navItems = [
    { label: "HOME", href: "/" },
    { label: "WORK", href: "/work" },
    { label: "PHOTOGRAHY", href: "/photography" },
    { label: "ARTICLE", href: "/blog" },
    { label: "CONTACT", href: "/contact" },
  ];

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
            className="group absolute left-1/2 -translate-x-1/2 flex h-9 w-9 items-center justify-center cursor-pointer"
          >
            <div className="grid grid-cols-2 gap-2.5 transition-transform duration-300 ease-out group-hover:rotate-45">
              <span className="h-1 w-1 rounded-full bg-white" />
              <span className="h-1 w-1 rounded-full bg-white" />
              <span className="h-1 w-1 rounded-full bg-white" />
              <span className="h-1 w-1 rounded-full bg-white" />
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

      {/* Smooth Slide-Up Fullscreen Navigation Overlay */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-50 flex flex-col justify-between bg-black transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        {/* Subtle 6% dot pattern + 3 vertical grid lines */}
        <div
          aria-hidden="true"
          className="bg-noise-pattern pointer-events-none absolute inset-0 opacity-[0.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center gap-[180px] sm:gap-[320px] lg:gap-[400px] overflow-hidden"
        >
          <div className="h-full w-px bg-[#161616]" />
          <div className="h-full w-px bg-[#161616]" />
          <div className="h-full w-px bg-[#161616]" />
        </div>

        {/* Top Bar inside Overlay (Stage 2: 4-corner elements) */}
        <div
          className={`relative z-10 mx-auto flex w-full max-w-[1480px] items-center justify-between px-4 py-7 sm:px-6 sm:py-8 lg:px-8 transition-all duration-500 ease-out ${
            menuOpen
              ? "translate-y-0 opacity-100 delay-150"
              : "translate-y-4 opacity-0 delay-0"
          }`}
        >
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="font-display flex items-center text-[15px] sm:text-[18px] font-medium leading-[28px] tracking-[0px] uppercase"
          >
            <span className="text-white/60">LOCAL/</span>
            <span className="ml-1 text-white tabular-nums">
              46° 28&apos; 58.6272&quot; N
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close Navigation Menu"
            className="absolute left-1/2 -translate-x-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#161616] text-white/80 transition-all duration-300 hover:rotate-90 hover:bg-white hover:text-black cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>

          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="font-display inline-flex items-center justify-center rounded-full border-2 border-white bg-black px-7 py-3 text-[14px] sm:text-[18px] font-semibold leading-[20px] tracking-[0px] uppercase text-white transition-all duration-300 hover:bg-white hover:text-black"
          >
            CONTACT NOW
          </Link>
        </div>

        {/* Centered Stacked Menu Links (Stage 3: staggered bottom-up reveal) */}
        <nav className="relative z-10 mx-auto flex flex-col items-center justify-center text-center">
          {navItems.map((item, idx) => {
            const isCurrent =
              (item.href === "/" && pathname === "/") ||
              (item.href === "/work" && pathname.startsWith("/work")) ||
              (item.href === "/photography" && pathname === "/photography") ||
              (item.href === "/contact" && pathname === "/contact");
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  transitionDelay: menuOpen ? `${240 + idx * 55}ms` : "0ms",
                }}
                className={`font-display text-5xl sm:text-7xl lg:text-[96px] xl:text-[112px] font-semibold uppercase leading-[0.94] tracking-[-0.02em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                } ${
                  isCurrent
                    ? "text-white/45 hover:text-white"
                    : "text-white hover:text-white/50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Copyright & Socials (Stage 2: 4-corner elements) */}
        <div
          className={`relative z-10 mx-auto flex w-full max-w-[1480px] flex-col items-center justify-between gap-4 px-4 pb-8 sm:flex-row sm:px-6 lg:px-8 font-display text-sm sm:text-base font-semibold uppercase tracking-[0.06em] text-white transition-all duration-500 ease-out ${
            menuOpen
              ? "translate-y-0 opacity-100 delay-150"
              : "translate-y-4 opacity-0 delay-0"
          }`}
        >
          <span className="text-white/80">©2024 ALL RIGHTS RESERVED</span>

          <div className="flex items-center gap-6">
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
                className="group inline-flex items-center gap-1 text-white transition-colors hover:text-[#ff462e]"
              >
                <span>{social.name}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
