"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FAQS, PRICING_PLANS, SERVICES, STATS } from "@/lib/data";

function ServiceRow({
  service,
  idx,
  isOpen,
  onToggle,
}: {
  service: (typeof SERVICES)[number];
  idx: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="group">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between py-6 sm:py-7 text-left transition-colors cursor-pointer"
      >
        <div className="flex items-start gap-10 sm:gap-16">
          <div className="mt-2 flex items-center gap-1.5 shrink-0">
            {SERVICES.map((_, dotIdx) => (
              <span
                key={dotIdx}
                className={`h-2 w-2 rounded-full ${dotIdx <= idx ? "bg-white" : "bg-white/25"
                  }`}
              />
            ))}
          </div>

          <div>
            <h3 className="font-display text-2xl sm:text-[26px] font-medium text-white transition-colors group-hover:text-white/80">
              {service.title}
            </h3>
            <p className="mt-1.5 text-xs sm:text-[13px] uppercase tracking-[0.06em] text-white/45">
              {service.subtitle}
            </p>
          </div>
        </div>

        <svg
          className={`ml-4 h-6 w-6 shrink-0 text-white/80 transition-transform duration-300 ease-out ${isOpen ? "rotate-180" : ""
            }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 9l6 6 6-6"
          />
        </svg>
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] ${
          isOpen
            ? "grid-rows-[1fr] opacity-100 duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            : "grid-rows-[0fr] opacity-0 duration-200 ease-in-out"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-[#161616] flex flex-col gap-6 pb-8 pt-8 pl-[88px] sm:flex-row sm:items-center sm:gap-8 sm:pl-[116px]">
            <div className="w-full sm:w-[250px] shrink-0 overflow-hidden rounded-xl bg-[#161616]">
              <img
                src={service.image}
                alt={service.title}
                width={250}
                height={160}
                loading="eager"
                decoding="async"
                className="h-[160px] w-full object-cover"
              />
            </div>
          <ul className="space-y-3">
            {service.checklist.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 font-display text-[11px] sm:text-xs uppercase tracking-[0.06em] text-white/75"
              >
                <svg
                  className="h-3.5 w-3.5 shrink-0 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServicesAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="relative z-20 overflow-hidden bg-black">
      <div
        aria-hidden="true"
        className="bg-noise-pattern pointer-events-none absolute inset-0 opacity-[0.06] will-change-transform"
      />
      <div className="relative z-10 divide-y divide-[#161616] border-y border-[#161616]">
        {SERVICES.map((service, idx) => (
          <ServiceRow
            key={service.title}
            service={service}
            idx={idx}
            isOpen={openIndex === idx}
            onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
          />
        ))}
      </div>
    </div>
  );
}

export function StatsGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [counts, setCounts] = useState(STATS.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 1200;
    const start = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(STATS.map((s) => Math.round(s.value * eased)));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started]);

  return (
    <div
      ref={ref}
      className="grid grid-cols-2 gap-6 py-12 lg:grid-cols-4 lg:gap-8"
    >
      {STATS.map((stat, idx) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-6 sm:p-8"
        >
          <div className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-white tabular-nums">
            {counts[idx]}
            <span className="text-[#ff462e]">{stat.suffix}</span>
          </div>
          <p className="mt-3 text-xs sm:text-sm uppercase tracking-[0.06em] text-white/60">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export function AboutScrollShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(rect.height - window.innerHeight * 0.6, 1);
        const passed = Math.max(0, -rect.top + window.innerHeight * 0.15);
        const nextProgress = Math.min(1, Math.max(0, passed / scrollable));
        setProgress(nextProgress);
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scale = 1 - progress * 0.45;
  const opacity = 1 - progress * 0.75;

  return (
    <div ref={containerRef} className="relative mt-36 sm:mt-48">
      <div className="sticky top-28 z-0 flex justify-center">
        <h2
          className="origin-center text-center font-display text-5xl sm:text-7xl lg:text-[112px] xl:text-[132px] font-semibold uppercase leading-[0.92] tracking-[-0.02em] text-white will-change-transform"
          style={{
            transform: `scale(${scale.toFixed(4)})`,
            opacity: opacity.toFixed(3),
          }}
        >
          MORE ABOUT
          <br />
          GREYOLA©
        </h2>
      </div>

      <div className="relative z-10 mx-auto mt-40 w-full max-w-[504px] overflow-hidden rounded-2xl bg-[#161616] sm:mt-56">
        <img
          src="https://framerusercontent.com/images/fgWEhtkY7w3HZA3XVtRwhpYRquM.jpg"
          alt="Greyola About Portrait"
          className="h-[520px] sm:h-[620px] w-full object-cover"
        />
      </div>
    </div>
  );
}

export function PricingSection() {
  const [annual, setAnnual] = useState(false);

  return (
    <div>
      {/* Monthly / Annual Toggle */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <span
          className={`text-xs font-semibold uppercase tracking-wider ${!annual ? "text-white" : "text-white/50"
            }`}
        >
          Monthly
        </span>
        <button
          type="button"
          onClick={() => setAnnual((prev) => !prev)}
          aria-label="Toggle billing frequency"
          className="relative h-7 w-14 rounded-full border border-white/20 bg-[#161616] p-1 transition-colors cursor-pointer"
        >
          <span
            className={`block h-5 w-5 rounded-full bg-white transition-transform duration-300 ${annual ? "translate-x-7 bg-[#ff462e]" : "translate-x-0"
              }`}
          />
        </button>
        <span
          className={`text-xs font-semibold uppercase tracking-wider ${annual ? "text-white" : "text-white/50"
            }`}
        >
          Annual
        </span>
      </div>

      {/* Pricing Cards */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PRICING_PLANS.map((plan) => {
          const price = annual ? plan.annual : plan.monthly;
          return (
            <div
              key={plan.name}
              className={`relative flex flex-col justify-between rounded-2xl border p-7 sm:p-8 transition-colors ${plan.pro
                ? "border-white/30 bg-[#161616]"
                : "border-white/[0.08] bg-[#0f0f0f]"
                }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-medium text-white">
                    {plan.name}
                  </h3>
                  {plan.pro && (
                    <span className="rounded-full bg-[#ff462e] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      PRO
                    </span>
                  )}
                </div>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl sm:text-5xl font-semibold text-white tabular-nums">
                    ${price}
                  </span>
                  <span className="text-sm text-white/50">/month</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  {plan.description}
                </p>

                <div className="mt-8 border-t border-white/[0.08] pt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
                    What’s included
                  </p>
                  <ul className="mt-4 space-y-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-3 text-sm text-white/70"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ff462e]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link
                href="/contact"
                className={`mt-8 inline-flex w-full items-center justify-center rounded-full py-3.5 text-xs font-semibold uppercase tracking-[0.08em] transition-all ${plan.pro
                  ? "bg-white text-black hover:bg-[#ff462e] hover:text-white"
                  : "border border-white/30 text-white hover:bg-white hover:text-black"
                  }`}
              >
                Get Started
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function FaqAccordion({ items = FAQS }: { items?: typeof FAQS }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
      {items.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={faq.number}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex w-full items-center justify-between py-6 text-left transition-colors hover:text-[#ff462e] cursor-pointer"
            >
              <div className="flex items-baseline gap-6">
                <span className="text-xs font-medium text-white/40 tabular-nums">
                  {faq.number}
                </span>
                <span className="font-display text-lg sm:text-xl font-medium text-white">
                  {faq.question}
                </span>
              </div>
              <span
                className={`ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-base transition-transform duration-300 ${isOpen ? "rotate-45 border-white bg-white text-black" : ""
                  }`}
              >
                +
              </span>
            </button>
            {isOpen && (
              <div className="pb-6 pl-10 pr-12 text-sm leading-relaxed text-white/65 max-w-3xl">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
