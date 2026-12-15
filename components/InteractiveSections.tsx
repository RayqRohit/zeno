"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FAQS, PRICING_PLANS, SERVICES, STATS } from "@/lib/data";

export function ServicesAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
      {SERVICES.map((service, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={service.title} className="group">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between py-6 sm:py-8 text-left transition-colors hover:text-[#ff462e] cursor-pointer"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-8">
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-white group-hover:text-[#ff462e] transition-colors">
                  {service.title}
                </h3>
                <span className="text-xs sm:text-sm text-white/50">
                  {service.subtitle}
                </span>
              </div>
              <span
                className={`ml-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-lg transition-transform duration-300 ${
                  isOpen ? "rotate-45 border-white bg-white text-black" : ""
                }`}
              >
                +
              </span>
            </button>
            {isOpen && (
              <div className="pb-7 pr-12 text-sm sm:text-base leading-relaxed text-white/70 max-w-2xl">
                {service.details}
              </div>
            )}
          </div>
        );
      })}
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

export function PricingSection() {
  const [annual, setAnnual] = useState(false);

  return (
    <div>
      {/* Monthly / Annual Toggle */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <span
          className={`text-xs font-semibold uppercase tracking-wider ${
            !annual ? "text-white" : "text-white/50"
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
            className={`block h-5 w-5 rounded-full bg-white transition-transform duration-300 ${
              annual ? "translate-x-7 bg-[#ff462e]" : "translate-x-0"
            }`}
          />
        </button>
        <span
          className={`text-xs font-semibold uppercase tracking-wider ${
            annual ? "text-white" : "text-white/50"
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
              className={`relative flex flex-col justify-between rounded-2xl border p-7 sm:p-8 transition-colors ${
                plan.pro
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
                className={`mt-8 inline-flex w-full items-center justify-center rounded-full py-3.5 text-xs font-semibold uppercase tracking-[0.08em] transition-all ${
                  plan.pro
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
                className={`ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-base transition-transform duration-300 ${
                  isOpen ? "rotate-45 border-white bg-white text-black" : ""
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
