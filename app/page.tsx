import { ArrowRight, BadgeCheck, Globe, MapPin } from "lucide-react";
import Link from "next/link";
import Footer from "@/components/Footer";
import GridLines from "@/components/GridLines";
import {
  AboutScrollShowcase,
  FaqAccordion,
  PricingSection,
  ServicesAccordion,
  StatsGrid,
} from "@/components/InteractiveSections";
import Navbar from "@/components/Navbar";
import SectionHeader from "@/components/SectionHeader";
import {
  APPROACH_PHASES,
  AWARDS,
  BRAND_LOGOS,
  EXPERIENCE_SLIDER_IMAGES,
  EXPERIENCES,
  PROJECTS,
  STACK_TOOLS,
  TESTIMONIALS,
  VISION_IMAGES,
} from "@/lib/data";

export default function Home() {
  return (
    <div className="relative min-h-screen text-white">
      <GridLines />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        {/* ==================== HERO SECTION ==================== */}
        <section className="pt-5 pb-12 sm:pt-7 sm:pb-16">
          <svg
            viewBox="0 0 1420 318"
            className="w-full h-auto overflow-visible select-none"
            aria-label="KLYRO"
          >
            <foreignObject width="100%" height="100%" style={{ overflow: "visible" }}>
              <div className="flex h-full w-full items-center justify-center">
                <h1
                  className="font-display font-semibold uppercase text-center text-white m-0 p-0 whitespace-nowrap"
                  style={{
                    fontSize: "400px",
                    lineHeight: "80%",
                    letterSpacing: "-4px",
                  }}
                >
                  KLYRO
                </h1>
              </div>
            </foreignObject>
          </svg>

          {/* 3-Column Hero Details with subtle top & bottom separator lines */}
          <div className="mt-6 border-y border-[#161616] py-7 sm:mt-8 sm:py-8">
            <div className="relative mx-auto flex flex-col items-center justify-between gap-8 sm:flex-row sm:px-10 lg:px-16">
              {/* Location */}
              <div className="flex flex-col items-center text-center">
                <MapPin className="mb-3 h-7 w-7 text-[#14c700]" strokeWidth={1.8} />
                <p className="font-display text-[12px] font-medium uppercase leading-[15px] tracking-[0.8px] text-white">
                  BASED IN LOS ANGELES,
                </p>
                <p className="font-display mt-0.5 text-[12px] font-medium uppercase leading-[15px] tracking-[0.8px] text-white/60">
                  CALIFORNIA
                </p>
              </div>

              {/* Availability (dead center on the middle vertical line) */}
              <div className="flex flex-col items-center text-center sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                <Globe className="mb-3 h-7 w-7 text-white" strokeWidth={1.5} />
                <p className="font-display text-[12px] font-medium uppercase leading-[15px] tracking-[0.8px] text-white">
                  AVAILABLE ALL AROUND
                </p>
                <p className="font-display mt-0.5 text-[12px] font-medium uppercase leading-[15px] tracking-[0.8px] text-white/60">
                  WORLDWIDE
                </p>
              </div>

              {/* Role */}
              <div className="flex flex-col items-center text-center">
                <BadgeCheck className="mb-3 h-7 w-7 text-[#009dff]" strokeWidth={1.8} />
                <p className="font-display text-[12px] font-medium uppercase leading-[15px] tracking-[0.8px] text-white">
                  FILM PRODUCTION
                </p>
                <p className="font-display mt-0.5 text-[12px] font-medium uppercase leading-[15px] tracking-[0.8px] text-white/60">
                  + PHOTOGRAPHY STUDIO
                </p>
              </div>
            </div>
          </div>

          {/* Hero Parallax Portrait */}
          <div className="mt-8 sm:mt-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#161616]">
            <img
              src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1800&q=85"
              alt="Klyro Film Production Studio"
              className="h-[480px] sm:h-[660px] lg:h-[820px] w-full object-cover object-center"
            />
          </div>
        </section>

        {/* ==================== 01 // APPROACH ==================== */}
        <section className="pt-6 pb-8 sm:pt-10 sm:pb-12">
          <SectionHeader
            index="01"
            label="//Approach"
            tag="Three Phases"
          />

          {/* Centered Editorial Intro */}
          <div className="mx-auto mt-14 text-center sm:mt-20">
            <h2 className="font-display text-3xl sm:text-[6.1vw] xl:text-[92px] font-semibold uppercase leading-[1.0] tracking-[-0.03em] text-white">
              I&apos;M GREYOLA FINN BASED IN
              <br />
              CALIFORNIA, USA.
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-white/60">
              I employed responsive designskills to maintain consistency across
              all devices.
            </p>

            {/* 01 - 02 - 03 Timeline Pills with connecting lines */}
            <div className="mx-auto mt-12 flex max-w-[540px] items-center justify-between px-4 sm:mt-16">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1a1a1a] text-xs font-display font-semibold text-white tabular-nums">
                01
              </div>
              <div className="h-px flex-1 bg-white/[0.08]" />
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1a1a1a] text-xs font-display font-semibold text-white tabular-nums">
                02
              </div>
              <div className="h-px flex-1 bg-white/[0.08]" />
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1a1a1a] text-xs font-display font-semibold text-white tabular-nums">
                03
              </div>
            </div>
          </div>

          {/* 3 Phases Centered Columns */}
          <div className="relative z-20 mx-auto mt-20 max-w-[1360px] overflow-hidden border border-[#161616] bg-black sm:mt-24">
            <div
              aria-hidden="true"
              className="bg-noise-pattern pointer-events-none absolute inset-0 opacity-[0.06]"
            />
            <div className="relative z-10 grid grid-cols-1 divide-y divide-[#161616] md:grid-cols-3 md:divide-x md:divide-y-0">
              {APPROACH_PHASES.map((phase, idx) => (
                <div
                  key={phase.number}
                  className="flex flex-col items-center px-6 py-12 text-center sm:py-16"
                >
                  {/* Step Indicator Dots */}
                  <div className="flex items-center gap-2">
                    {[0, 1, 2].map((dotIdx) => (
                      <span
                        key={dotIdx}
                        className={`h-2 w-2 rounded-full ${dotIdx <= idx ? "bg-white" : "bg-white/25"
                          }`}
                      />
                    ))}
                  </div>

                  {/* 3 Small Rounded Square Images */}
                  <div className="mt-6 flex items-center justify-center gap-2.5">
                    {phase.images.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        alt=""
                        className="h-14 w-14 sm:h-16 sm:w-16 rounded-lg bg-[#161616] object-cover"
                      />
                    ))}
                  </div>

                  <h3 className="mt-6 font-display text-lg sm:text-xl font-semibold uppercase tracking-tight text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-2.5 max-w-[290px] text-sm sm:text-base leading-relaxed text-white/55">
                    {phase.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Brand Logo Ticker */}
          <div className="relative z-20 mt-24 overflow-hidden border-y border-[#161616] bg-black py-5 sm:mt-32 sm:py-6">
            <div
              aria-hidden="true"
              className="bg-noise-pattern pointer-events-none absolute inset-0 opacity-[0.06]"
            />
            <div
              className="relative z-10 overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent, black 14%, black 86%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent, black 14%, black 86%, transparent)",
              }}
            >
              <div className="animate-marquee flex items-center gap-4 sm:gap-5">
                {[...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS].map(
                  (logo, idx) => (
                    <div
                      key={idx}
                      className="flex h-[140px] w-[220px] shrink-0 items-center justify-center rounded-[10px] border border-[#161616] bg-[#0a0a0a] sm:h-[170px] sm:w-[255px]"
                    >
                      <img
                        src={logo}
                        alt="Partner Logo"
                        className="h-8 sm:h-9 w-auto opacity-90 transition-opacity hover:opacity-100"
                      />
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 02 // PORTFOLIO ==================== */}
        <section id="portfolio" className="pt-20 pb-12 sm:pt-28 sm:pb-20">
          <SectionHeader
            index="02"
            label="//Portfolio"
            tag="2013 - 2025"
          />

          <div className="mt-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-display text-5xl sm:text-7xl lg:text-[104px] xl:text-[116px] font-semibold uppercase leading-[0.92] tracking-[-0.02em] text-white">
              Latest
              <br />
              Portfolio
            </h2>
            <p className="font-display max-w-[310px] text-[15px] sm:text-[17px] font-normal leading-[1.45] text-white md:mb-2">
              My creative spirit comes alive in the digital realm. With nimble
              fingers flying across the device.
            </p>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-y-20 sm:mt-24">
            {PROJECTS.map((project, idx) => {
              const layoutClasses =
                [
                  "md:col-span-6",
                  "md:col-span-5 md:col-start-8 md:mt-40",
                  "md:col-span-6 md:col-start-4",
                  "md:col-span-5 md:self-end",
                  "md:col-span-6 md:col-start-7",
                ][idx] || "md:col-span-6";

              const imgHeights =
                [
                  "h-[360px] sm:h-[500px]",
                  "h-[240px] sm:h-[290px]",
                  "h-[320px] sm:h-[400px]",
                  "h-[260px] sm:h-[310px]",
                  "h-[340px] sm:h-[440px]",
                ][idx] || "h-[360px]";

              return (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className={`group block ${layoutClasses}`}
                >
                  <div className="overflow-hidden rounded-xl bg-[#161616]">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${imgHeights}`}
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between">
                    <div className="flex items-start gap-12 sm:gap-20">
                      <div className="mt-2 flex items-center gap-1.5">
                        {PROJECTS.map((_, dotIdx) => (
                          <span
                            key={dotIdx}
                            className={`h-2 w-2 rounded-full ${dotIdx <= idx ? "bg-white" : "bg-white/25"
                              }`}
                          />
                        ))}
                      </div>
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-medium text-white">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 text-[11px] uppercase tracking-[0.06em] text-white/50">
                          {project.category}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className="mt-1 h-5 w-5 text-white transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.8}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ==================== 03 // WHO AM I ==================== */}
        <section id="about" className="py-12 sm:py-24">
          <SectionHeader index="03" label="//Who Am I" tag="Since 2000" />

          <AboutScrollShowcase />

          <div className="relative z-10 mx-auto mt-14 max-w-3xl space-y-6 text-center sm:mt-16">
            <p className="font-display text-xl sm:text-2xl lg:text-[28px] font-medium uppercase leading-snug tracking-tight text-white">
              I&apos;M AN INNOVATIVE DESIGNER AND DIGITAL ARTIST IN USA. MY
              PASSION FOR MINIMALIST AESTHETICS, ELEGANT TYPOGRAPHY, AND
              INTUITIVE DESIGN SHINES THROUGH IN MY WORK.
            </p>

            <p className="mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-white/60">
              I&apos;m on the cutting edge of no-code tools that allow me to
              bring my creative visions to life. Though my methods may be
              unconventional, my dedication to the craft is unparalleled. I
              thrive on finding &quot;unexpected solutions&quot; and believe
              that with the right perspective, design can elevate the human
              experience.
            </p>

            <div className="pt-4">
              <Link
                href="/contact"
                className="font-display inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-[16px] sm:text-[18px] font-semibold uppercase leading-[20px] tracking-[0px] text-black transition-all hover:bg-[#ff462e] hover:text-white"
              >
                Download Resume
              </Link>
            </div>
          </div>
        </section>

        {/* ==================== 04 // SERVICES ==================== */}
        <section id="services" className="py-12 sm:py-24">
          <SectionHeader
            index="04"
            label="//Services"
            tag="Fast Delivery"
          />

          <div className="mt-12 mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-display text-5xl sm:text-7xl lg:text-[96px] xl:text-[110px] font-semibold uppercase leading-[0.92] tracking-[-0.02em] text-white">
              PRO
              <br />
              SERVICES
            </h2>
            <p className="font-display max-w-[290px] text-[15px] sm:text-[17px] leading-[1.45] text-white md:mb-2">
              Discover our range of services designed to elevate your brand to
              next level.
            </p>
          </div>

          <div className="lg:ml-auto lg:w-[60%]">
            <ServicesAccordion />
          </div>

          <div className="mt-16 sm:mt-24 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#161616]">
            <img
              src="https://framerusercontent.com/images/QDcJB2OLe3UAxM2RM7hyw8eeCo.jpg"
              alt="Greyola Portrait"
              className="h-[460px] sm:h-[620px] lg:h-[740px] w-full object-cover object-[50%_24%]"
            />
          </div>
        </section>

        {/* ==================== 05 // VOICE OF GREY ==================== */}
        <section className="py-12 sm:py-24">
          <SectionHeader
            index="05"
            label="//Voice Of Grey"
            tag="Since 2000"
          />

          <div className="relative mt-20 sm:mt-28">
            {/* Sticky Centered Statement & Signature */}
            <div className="sticky top-32 z-0 mx-auto max-w-6xl text-center py-12">
              <h2 className="font-display text-2xl sm:text-4xl lg:text-[42px] font-semibold uppercase leading-[1.15] tracking-[-0.02em] text-white">
                A LOS ANGELES-BASED INDEPENDENT CREATIVE, SPECIALIZING IN
                HELPING BUSINESSES AND INDIVIDUALS TURN THEIR IDEAS INTO
                IMPACTFUL DEVELOPMENT AND DESIGN SOLUTIONS.
              </h2>

              {/* Handwritten Signature */}
              <div className="mt-8 flex justify-center">
                <svg
                  width="120"
                  height="42"
                  viewBox="0 0 140 50"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Signature"
                  className="text-white/90"
                >
                  <path
                    d="M12 38C16 24 22 10 25 10C28 10 24 30 27 32C30 34 38 14 42 14C46 14 41 33 46 33C51 33 56 24 61 24C65 24 63 31 68 31C73 31 76 23 81 23C85 23 83 31 89 31C95 31 102 15 106 12C109 10 105 30 110 31C115 32 122 13 126 12C129 11 124 30 130 30M18 42C45 39 95 37 132 38"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Staggered Floating Gallery Images Scrolling Upward Over Text (Exact 1&2, 3, 4&5, 6 layout) */}
            <div className="relative z-10 mx-auto mt-16 max-w-6xl space-y-28 sm:mt-24 sm:px-10 lg:px-16 sm:space-y-44 pb-20">
              {/* Row 1: 1 & 2 */}
              <div className="flex items-start justify-between gap-6">
                <div className="mt-10 w-[45%] sm:mt-20 sm:w-[270px] overflow-hidden rounded-xl">
                  <img
                    src={VISION_IMAGES[0]}
                    alt="Vision 1"
                    className="block h-[160px] sm:h-[200px] w-full object-cover"
                  />
                </div>
                <div className="w-[45%] sm:w-[264px] overflow-hidden rounded-xl">
                  <img
                    src={VISION_IMAGES[1]}
                    alt="Vision 2"
                    className="block h-[220px] sm:h-[295px] w-full object-cover"
                  />
                </div>
              </div>

              {/* Row 2: 3 */}
              <div className="flex justify-center">
                <div className="w-[60%] sm:w-[264px] overflow-hidden rounded-xl">
                  <img
                    src={VISION_IMAGES[2]}
                    alt="Vision 3"
                    className="block w-full h-auto"
                  />
                </div>
              </div>

              {/* Row 3: 4 & 5 */}
              <div className="flex items-end justify-between gap-6">
                <div className="w-[52%] sm:w-[399px] overflow-hidden rounded-xl">
                  <img
                    src={VISION_IMAGES[3]}
                    alt="Vision 4"
                    className="block w-full h-auto"
                  />
                </div>
                <div className="w-[42%] sm:w-[264px] overflow-hidden rounded-xl">
                  <img
                    src={VISION_IMAGES[4]}
                    alt="Vision 5"
                    className="block w-full h-auto"
                  />
                </div>
              </div>

              {/* Row 4: 6 */}
              <div className="flex justify-center">
                <div className="w-[82%] sm:w-[504px] overflow-hidden rounded-xl">
                  <img
                    src={VISION_IMAGES[5]}
                    alt="Vision 6"
                    className="block w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 06 // STATS ==================== */}
        <section className="py-12 sm:py-16">
          <SectionHeader index="06" label="//Stats" tag="Fun Facts" />
          <StatsGrid />
        </section>

        {/* ==================== 07 // EXPERIENCE ==================== */}
        <section className="pt-12 pb-10 sm:pt-24 sm:pb-16">
          <SectionHeader
            index="07"
            label="//Experience"
            tag="2013 - Present"
          />

          <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12 sm:mt-24">
            <div className="lg:col-span-5">
              <h2 className="sticky top-28 font-display text-2xl sm:text-3xl font-semibold uppercase tracking-tight text-white">
                EXPERIENCE
              </h2>
            </div>

            <div className="lg:col-span-7 relative z-20 overflow-hidden bg-black">
              <div
                aria-hidden="true"
                className="bg-noise-pattern pointer-events-none absolute inset-0 opacity-[0.06] will-change-transform"
              />
              <div className="relative z-10 divide-y divide-[#161616] border-y border-[#161616]">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.company} className="py-10">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-tight text-white">
                        {exp.company}
                      </h3>
                      <span className="font-display text-xs font-medium uppercase tracking-[0.06em] text-white/50 tabular-nums shrink-0">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-2 font-display text-[11px] font-semibold uppercase tracking-[0.06em] text-white/80">
                      {exp.role}
                    </p>
                    <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-white/55">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Experience Photo Slider */}
          <div className="relative z-20 mt-20 overflow-hidden border-y border-[#161616] bg-black py-10 sm:mt-24 sm:py-12">
            <div
              aria-hidden="true"
              className="bg-noise-pattern pointer-events-none absolute inset-0 opacity-[0.06] will-change-transform"
            />
            <div
              className="relative z-10 overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              }}
            >
              <div className="animate-marquee flex items-center gap-5">
                {[
                  ...EXPERIENCE_SLIDER_IMAGES,
                  ...EXPERIENCE_SLIDER_IMAGES,
                  ...EXPERIENCE_SLIDER_IMAGES,
                ].map((src, idx) => (
                  <div
                    key={idx}
                    className="h-[200px] w-[300px] shrink-0 overflow-hidden rounded-xl bg-[#161616] sm:h-[230px] sm:w-[350px]"
                  >
                    <img
                      src={src}
                      alt={`Experience highlight ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 08 // AWARDS ==================== */}
        <section className="pt-10 pb-12 sm:pt-14 sm:pb-24">
          <SectionHeader index="08" label="//Awards" tag="Recognition" />

          <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12 sm:mt-24">
            <div className="lg:col-span-5">
              <h2 className="sticky top-28 font-display text-2xl sm:text-3xl font-semibold uppercase tracking-tight text-white">
                AWARDS
              </h2>
            </div>

            <div className="lg:col-span-7 relative z-20 overflow-hidden bg-black">
              <div
                aria-hidden="true"
                className="bg-noise-pattern pointer-events-none absolute inset-0 opacity-[0.06] will-change-transform"
              />
              <div className="relative z-10 divide-y divide-[#161616] border-y border-[#161616]">
                {AWARDS.map((award) => (
                  <div key={award.org} className="py-10">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-tight text-white">
                        {award.org}
                      </h3>
                      <span className="font-display text-xs font-medium uppercase tracking-[0.06em] text-white/50 tabular-nums shrink-0">
                        {award.year}
                      </span>
                    </div>
                    <p className="mt-2 font-display text-[11px] font-semibold uppercase tracking-[0.06em] text-white/80">
                      {award.title}
                    </p>
                    <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-white/55">
                      {award.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Experience Photo Slider */}
          <div className="relative z-20 mt-20 overflow-hidden border-y border-[#161616] bg-black py-10 sm:mt-24 sm:py-12">
            <div
              aria-hidden="true"
              className="bg-noise-pattern pointer-events-none absolute inset-0 opacity-[0.06] will-change-transform"
            />
            <div
              className="relative z-10 overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              }}
            >
              <div className="animate-marquee flex items-center gap-5">
                {[
                  ...EXPERIENCE_SLIDER_IMAGES,
                  ...EXPERIENCE_SLIDER_IMAGES,
                  ...EXPERIENCE_SLIDER_IMAGES,
                ].map((src, idx) => (
                  <div
                    key={idx}
                    className="h-[200px] w-[300px] shrink-0 overflow-hidden rounded-xl bg-[#161616] sm:h-[230px] sm:w-[350px]"
                  >
                    <img
                      src={src}
                      alt={`Experience highlight ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 09 // PRICING ==================== */}
        <section className="py-12 sm:py-20">
          <SectionHeader index="09" label="//Pricing" tag="Best Plans" />

          <div className="mt-14 text-center">
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-semibold uppercase leading-[1.0] tracking-[-0.02em] text-white">
              BIG OR SMALL?
              <br />
              I HAVE A PLAN.
            </h2>
          </div>

          <PricingSection />

          <div className="mt-16 sm:mt-24 overflow-hidden rounded-2xl border border-[#161616] bg-[#161616]">
            <img
              src="https://framerusercontent.com/images/edesi3zrngnOaaFS0ZO0deHO8W0.jpg"
              alt="Greyola Portrait"
              className="h-[460px] sm:h-[620px] lg:h-[740px] w-full object-cover object-[50%_24%]"
            />
          </div>
        </section>

        {/* ==================== 010 // STACK & TOOLS ==================== */}
        <section className="py-12 sm:py-24">
          <SectionHeader index="010" label="//Title" tag="Sub Title" />

          <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12 sm:mt-24">
            <div className="lg:col-span-5">
              <h2 className="sticky top-28 font-display text-2xl sm:text-3xl font-semibold uppercase tracking-tight text-white">
                STACK &amp; TOOLS
              </h2>
            </div>

            <div className="lg:col-span-7 relative z-20 overflow-hidden bg-black">
              <div
                aria-hidden="true"
                className="bg-noise-pattern pointer-events-none absolute inset-0 opacity-[0.06] will-change-transform"
              />
              <div className="relative z-10 divide-y divide-[#161616] border-y border-[#161616]">
                {STACK_TOOLS.map((tool) => (
                  <div key={tool.name} className="py-10">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-tight text-white">
                      {tool.name}
                    </h3>
                    <div className="mt-2 flex items-baseline justify-between gap-4">
                      <p className="font-display text-[11px] font-semibold uppercase tracking-[0.06em] text-white/80">
                        {tool.role}
                      </p>
                      <span className="font-display text-xs font-medium uppercase tracking-[0.06em] text-white/50 tabular-nums shrink-0">
                        {tool.metric}
                      </span>
                    </div>
                    <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-white/55">
                      {tool.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 011 // TESTIMONIALS ==================== */}
        <section className="pt-12 pb-10 sm:pt-24 sm:pb-16">
          <SectionHeader index="011" label="//Testimonial" tag="Voices" />

          <h2 className="mt-14 mb-12 text-center font-display text-2xl sm:text-4xl lg:text-[42px] font-semibold uppercase leading-[1.08] tracking-[-0.02em] text-white">
            Trusted By
            <br />
            International Brands
          </h2>

          <div
            className="space-y-6 overflow-hidden py-4"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            }}
          >
            <div className="animate-marquee-slow flex gap-6">
              {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
                <div
                  key={`t1-${idx}`}
                  className="w-[420px] sm:w-[540px] shrink-0 rounded-2xl border border-[#161616] bg-[#0a0a0a] p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="font-display text-lg font-semibold uppercase tracking-tight text-white">
                          {t.name}
                        </h4>
                        <p className="mt-0.5 font-display text-xs uppercase tracking-[0.06em] text-white/45">
                          {t.role}
                        </p>
                      </div>
                    </div>
                    <img
                      src={t.logo}
                      alt=""
                      className="h-10 w-auto opacity-90"
                    />
                  </div>
                  <div className="relative mt-5 overflow-hidden rounded-xl border border-[#161616] bg-[#050505] p-6">
                    <div
                      aria-hidden="true"
                      className="bg-noise-pattern pointer-events-none absolute inset-0 opacity-[0.025]"
                    />
                    <p className="relative z-10 font-display text-lg sm:text-xl font-semibold uppercase leading-[1.4] text-white">
                      {t.quote}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="animate-marquee-reverse flex gap-6">
              {[...TESTIMONIALS.slice().reverse(), ...TESTIMONIALS.slice().reverse()].map(
                (t, idx) => (
                  <div
                    key={`t2-${idx}`}
                    className="w-[420px] sm:w-[540px] shrink-0 rounded-2xl border border-[#161616] bg-[#0a0a0a] p-6 sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className="h-16 w-16 rounded-lg object-cover"
                        />
                        <div>
                          <h4 className="font-display text-lg font-semibold uppercase tracking-tight text-white">
                            {t.name}
                          </h4>
                          <p className="mt-0.5 font-display text-xs uppercase tracking-[0.06em] text-white/45">
                            {t.role}
                          </p>
                        </div>
                      </div>
                      <img
                        src={t.logo}
                        alt=""
                        className="h-10 w-auto opacity-90"
                      />
                    </div>
                    <div className="relative mt-5 overflow-hidden rounded-xl border border-[#161616] bg-[#050505] p-6">
                      <div
                        aria-hidden="true"
                        className="bg-noise-pattern pointer-events-none absolute inset-0 opacity-[0.025]"
                      />
                      <p className="relative z-10 font-display text-lg sm:text-xl font-semibold uppercase leading-[1.4] text-white">
                        {t.quote}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* ==================== 012 // FAQ ==================== */}
        <section className="pt-10 pb-12 sm:pt-14 sm:pb-24">
          <SectionHeader index="012" label="//FAQ" tag="Concerns" />

          <h2 className="mt-14 mb-12 text-center font-display text-2xl sm:text-4xl lg:text-[42px] font-semibold uppercase leading-[1.08] tracking-[-0.02em] text-white">
            Frequently
            <br />
            Asked Questions
          </h2>

          <FaqAccordion />
        </section>
      </main>

      <Footer />
    </div>
  );
}
