"use client";

import { Check, ChevronDown, Plus, X } from "lucide-react";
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

        <ChevronDown
          className={`ml-4 h-6 w-6 shrink-0 text-white/80 transition-transform duration-300 ease-out ${isOpen ? "rotate-180" : ""
            }`}
        />
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] ${isOpen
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
                  <Check className="h-3.5 w-3.5 shrink-0 text-white" strokeWidth={2.2} />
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
      className="relative z-20 mt-14 overflow-hidden border-y border-[#161616] bg-black py-10 sm:mt-16 sm:py-12"
    >
      <div
        aria-hidden="true"
        className="bg-noise-pattern pointer-events-none absolute inset-0 opacity-[0.06] will-change-transform"
      />
      <div className="relative z-10 grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
        {STATS.map((stat, idx) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-[#161616] bg-[#0f0f0f] p-6 sm:p-8 text-center"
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
          KLYRO©
        </h2>
      </div>

      <div className="relative z-10 mx-auto mt-40 w-full max-w-[504px] overflow-hidden rounded-2xl bg-[#161616] sm:mt-56">
        <img
          src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85"
          alt="Klyro Studio Camera Gear"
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
          className={`font-display text-[11px] font-semibold uppercase tracking-[0.06em] ${!annual ? "text-white" : "text-white/50"
            }`}
        >
          Monthly
        </span>
        <button
          type="button"
          onClick={() => setAnnual((prev) => !prev)}
          aria-label="Toggle billing frequency"
          className="relative h-7 w-13 rounded-full border border-white/15 bg-[#1a1a1a] p-1 transition-colors cursor-pointer"
        >
          <span
            className={`block h-5 w-5 rounded-full bg-white transition-transform duration-300 ${annual ? "translate-x-6" : "translate-x-0"
              }`}
          />
        </button>
        <span
          className={`font-display text-[11px] font-semibold uppercase tracking-[0.06em] ${annual ? "text-white" : "text-white/50"
            }`}
        >
          Annual
        </span>
      </div>

      {/* Pricing Cards */}
      <div className="relative z-20 mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PRICING_PLANS.map((plan) => {
          const price = annual ? plan.annual : plan.monthly;
          return (
            <div
              key={plan.name}
              className="flex flex-col justify-between rounded-2xl border border-[#161616] bg-[#0a0a0a] p-5 sm:p-6"
            >
              <div>
                {/* Top: Price + Circle + Button */}
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-3xl sm:text-[34px] font-semibold text-white tabular-nums">
                      ${price}
                    </span>
                    <span className="font-display text-[11px] uppercase tracking-[0.06em] text-white/45">
                      /MONTH
                    </span>
                  </div>

                  <Link
                    href="/contact"
                    aria-label={`Select ${plan.name}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#161616] text-white/80 transition-all duration-300 hover:rotate-90 hover:bg-white hover:text-black"
                  >
                    <Plus className="h-5 w-5" strokeWidth={2} />
                  </Link>
                </div>

                {/* Plan Title + PRO badge */}
                <div className="mt-7 flex items-center gap-3 pb-5 border-b border-[#161616]">
                  <h3 className="font-display text-base sm:text-lg font-semibold uppercase tracking-tight text-white">
                    {plan.name}
                  </h3>
                  {plan.pro && (
                    <span className="rounded-full bg-white px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-black">
                      PRO
                    </span>
                  )}
                </div>

                <p className="mt-5 text-xs sm:text-sm leading-relaxed text-white/55">
                  {plan.description}
                </p>

                {/* Inner What's Included Box */}
                <div className="relative mt-6 overflow-hidden rounded-xl border border-[#161616] bg-[#050505] p-5">
                  <div
                    aria-hidden="true"
                    className="bg-noise-pattern pointer-events-none absolute inset-0 opacity-[0.025]"
                  />
                  <div className="relative z-10">
                    <p className="font-display text-base sm:text-lg font-medium text-white">
                      What’s included
                    </p>
                    <ul className="mt-4 space-y-3">
                      {plan.features.map((feat, fIdx) => {
                        const included = fIdx < plan.includedCount;
                        return (
                          <li
                            key={feat}
                            className={`flex items-center gap-3 font-display text-xs sm:text-[13px] uppercase tracking-[0.06em] ${included ? "text-white/75" : "text-white/25"
                              }`}
                          >
                            {included ? (
                              <Check className="h-3.5 w-3.5 shrink-0 text-white" strokeWidth={2.2} />
                            ) : (
                              <X className="h-3.5 w-3.5 shrink-0 text-[#8a2620]" strokeWidth={2.2} />
                            )}
                            <span>{feat}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function FaqAccordion({ items = FAQS }: { items?: typeof FAQS }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="relative z-20 mx-auto max-w-6xl overflow-hidden bg-black">
      <div
        aria-hidden="true"
        className="bg-noise-pattern pointer-events-none absolute inset-0 opacity-[0.06] will-change-transform"
      />
      <div className="relative z-10 divide-y divide-[#161616] border-y border-[#161616]">
        {items.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={faq.number} className="group">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full items-center justify-between py-6 sm:py-7 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-baseline gap-10 sm:gap-16">
                  <span className="font-display text-sm font-semibold text-white/70 tabular-nums shrink-0">
                    {faq.number}
                  </span>
                  <span className="font-display text-base sm:text-lg font-semibold uppercase tracking-tight text-white transition-colors group-hover:text-white/80">
                    {faq.question}
                  </span>
                </div>
                <Plus
                  className={`ml-4 h-5 w-5 shrink-0 text-white/80 transition-transform duration-300 ease-out ${isOpen ? "rotate-45" : ""
                    }`}
                  strokeWidth={2}
                />
              </button>
              <div
                className={`grid transition-[grid-template-rows,opacity] ${isOpen
                  ? "grid-rows-[1fr] opacity-100 duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  : "grid-rows-[0fr] opacity-0 duration-200 ease-in-out"
                  }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="pb-6 pl-14 sm:pl-20 pr-8 text-base sm:text-[17px] leading-relaxed text-white/65">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
