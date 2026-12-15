import Link from "next/link";
import Footer from "@/components/Footer";
import GridLines from "@/components/GridLines";
import {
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
        <section className="pt-8 pb-16 sm:pt-10 sm:pb-24">
          <svg
            viewBox="0 0 1420 318"
            className="w-full h-auto overflow-visible select-none"
            aria-label="GREYO"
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
                  GREYO
                </h1>
              </div>
            </foreignObject>
          </svg>

          {/* 3-Column Hero Details with subtle top & bottom separator lines */}
          <div className="mt-6 border-y border-[#161616] py-7 sm:mt-8 sm:py-8">
            <div className="relative mx-auto flex flex-col items-center justify-between gap-8 sm:flex-row sm:px-10 lg:px-16">
            {/* Location */}
            <div className="flex flex-col items-center text-center">
              <svg
                className="mb-3 h-7 w-7 text-[#14c700]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z"
                />
                <circle cx="12" cy="11" r="2.2" />
              </svg>
              <p className="font-display text-[12px] font-medium uppercase leading-[15px] tracking-[0.8px] text-white">
                BASED IN LOS ANGELES,
              </p>
              <p className="font-display mt-0.5 text-[12px] font-medium uppercase leading-[15px] tracking-[0.8px] text-white/60">
                CALIFORNIA
              </p>
            </div>

            {/* Availability (dead center on the middle vertical line) */}
            <div className="flex flex-col items-center text-center sm:absolute sm:left-1/2 sm:-translate-x-1/2">
              <svg
                className="mb-3 h-7 w-7 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="12" r="9" />
                <ellipse cx="12" cy="12" rx="4" ry="9" />
                <path d="M3.6 9h16.8M3.6 15h16.8" />
              </svg>
              <p className="font-display text-[12px] font-medium uppercase leading-[15px] tracking-[0.8px] text-white">
                AVAILABLE ALL AROUND
              </p>
              <p className="font-display mt-0.5 text-[12px] font-medium uppercase leading-[15px] tracking-[0.8px] text-white/60">
                WORLDWIDE
              </p>
            </div>

            {/* Role */}
            <div className="flex flex-col items-center text-center">
              <svg
                className="mb-3 h-7 w-7 text-[#009dff]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <p className="font-display text-[12px] font-medium uppercase leading-[15px] tracking-[0.8px] text-white">
                DIGITAL DESIGNER
              </p>
              <p className="font-display mt-0.5 text-[12px] font-medium uppercase leading-[15px] tracking-[0.8px] text-white/60">
                + FRAMER DEVELOPER
              </p>
            </div>
            </div>
          </div>

          {/* Hero Parallax Portrait */}
          <div className="mt-8 sm:mt-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#161616]">
            <img
              src="https://framerusercontent.com/images/QDcJB2OLe3UAxM2RM7hyw8eeCo.jpg"
              alt="Greyola Finn Portrait"
              className="h-[480px] sm:h-[660px] lg:h-[820px] w-full object-cover object-[50%_24%]"
            />
          </div>
        </section>

        {/* ==================== 01 // APPROACH ==================== */}
        <section className="py-12 sm:py-20">
          <SectionHeader
            index="01"
            label="//Approach"
            tag="Three Phases"
          />

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.1] tracking-tight text-white">
                I&apos;m Greyola Finn Based in California, USA.
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/60">
                I employed responsive designskills to maintain consistency across
                all devices.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {APPROACH_PHASES.map((phase) => (
                <div
                  key={phase.number}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#ff462e] tabular-nums">
                      {phase.number}
                    </span>
                    <div className="flex -space-x-2">
                      {phase.images.map((img, i) => (
                        <img
                          key={i}
                          src={img}
                          alt=""
                          className="h-9 w-9 rounded-full border border-[#0f0f0f] object-cover bg-[#161616]"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mt-10">
                    <h3 className="font-display text-lg font-medium text-white">
                      {phase.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/60">
                      {phase.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Brand Logo Ticker */}
          <div className="mt-16 overflow-hidden border-y border-white/[0.08] py-8">
            <div className="animate-marquee flex items-center gap-16">
              {[...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS].map(
                (logo, idx) => (
                  <img
                    key={idx}
                    src={logo}
                    alt="Partner Logo"
                    className="h-7 w-auto opacity-70 grayscale transition-opacity hover:opacity-100"
                  />
                )
              )}
            </div>
          </div>
        </section>

        {/* ==================== 02 // PORTFOLIO ==================== */}
        <section id="portfolio" className="py-12 sm:py-20">
          <SectionHeader
            index="02"
            label="//Portfolio"
            tag="2013 - 2025"
          />

          <div className="mt-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-display text-5xl sm:text-6xl lg:text-8xl font-semibold uppercase tracking-tight text-white">
              Latest
              <br />
              Portfolio
            </h2>
            <p className="max-w-sm text-sm sm:text-base leading-relaxed text-white/60">
              My creative spirit comes alive in the digital realm. With nimble
              fingers flying across the device.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {PROJECTS.map((project, idx) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className={`group block overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0f0f0f] transition-colors hover:border-white/25 ${
                  idx === 0 ? "md:col-span-2" : ""
                }`}
              >
                <div className="overflow-hidden bg-[#161616]">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      idx === 0
                        ? "h-[340px] sm:h-[520px]"
                        : "h-[300px] sm:h-[400px]"
                    }`}
                  />
                </div>
                <div className="flex items-center justify-between p-6">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-white group-hover:text-[#ff462e] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.06em] text-white/50">
                      {project.category}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                    ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ==================== 03 // WHO AM I ==================== */}
        <section id="about" className="py-12 sm:py-20">
          <SectionHeader index="03" label="//Who Am I" tag="Since 2000" />

          <h2 className="mt-12 font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-white">
            More About greyola©
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#161616]">
              <img
                src="https://framerusercontent.com/images/fgWEhtkY7w3HZA3XVtRwhpYRquM.jpg"
                alt="Greyola About Portrait"
                className="h-[460px] sm:h-[560px] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between space-y-8 lg:pl-8">
              <p className="font-display text-xl sm:text-2xl lg:text-3xl font-medium uppercase leading-snug tracking-tight text-white">
                I&apos;M AN INNOVATIVE DESIGNER AND DIGITAL ARTIST IN USA. MY
                PASSION FOR MINIMALIST AESTHETICS, ELEGANT TYPOGRAPHY, AND
                INTUITIVE DESIGN SHINES THROUGH IN MY WORK.
              </p>

              <p className="text-base leading-relaxed text-white/60">
                I&apos;m on the cutting edge of no-code tools that allow me to
                bring my creative visions to life. Though my methods may be
                unconventional, my dedication to the craft is unparalleled. I
                thrive on finding &quot;unexpected solutions&quot; and believe
                that with the right perspective, design can elevate the human
                experience.
              </p>

              <div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-all hover:border-white hover:bg-white hover:text-black"
                >
                  Download Resume
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 04 // SERVICES ==================== */}
        <section id="services" className="py-12 sm:py-20">
          <SectionHeader
            index="04"
            label="//Services"
            tag="Fast Delivery"
          />

          <div className="mt-12 mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-white">
              Pro Services
            </h2>
            <p className="max-w-sm text-sm sm:text-base text-white/60">
              Discover our range of services designed to elevate your brand to
              next level.
            </p>
          </div>

          <ServicesAccordion />
        </section>

        {/* ==================== MY VISION GALLERY ==================== */}
        <section className="py-12 sm:py-20">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white">
              My Vision
            </h2>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#161616] px-4 py-2">
              <img
                src="https://framerusercontent.com/images/gPqr7rZSe49I2LnZy4JermGDfw.jpg"
                alt="Greyola Signature"
                className="h-14 w-auto object-contain"
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {VISION_IMAGES.map((src, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#161616]"
              >
                <img
                  src={src}
                  alt={`Vision ${idx + 1}`}
                  className="h-56 sm:h-64 w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </section>

        {/* ==================== 05 // VOICE OF GREY ==================== */}
        <section className="py-12 sm:py-20">
          <SectionHeader
            index="05"
            label="//Voice Of Grey"
            tag="Since 2000"
          />

          <h2 className="mt-12 font-display text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.12] tracking-tight text-white max-w-5xl">
            A Los Angeles-based independent creative, specializing in helping
            businesses and individuals turn their ideas into impactful
            development and design solutions.
          </h2>

          <div className="mt-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#161616]">
            <img
              src="https://framerusercontent.com/images/edesi3zrngnOaaFS0ZO0deHO8W0.jpg"
              alt="Voice of Grey"
              className="h-[360px] sm:h-[520px] w-full object-cover"
            />
          </div>
        </section>

        {/* ==================== 06 // STATS ==================== */}
        <section className="py-12 sm:py-16">
          <SectionHeader index="06" label="//Stats" tag="Fun Facts" />
          <StatsGrid />
        </section>

        {/* ==================== 07 // EXPERIENCE ==================== */}
        <section className="py-12 sm:py-20">
          <SectionHeader
            index="07"
            label="//Experience"
            tag="2013 - Present"
          />

          <h2 className="mt-12 mb-10 font-display text-4xl sm:text-6xl font-semibold uppercase tracking-tight text-white">
            EXPERIENCE
          </h2>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.company}
                className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-white">
                    {exp.company}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-wider text-white/50">
                    {exp.role}
                  </p>
                </div>
                <div className="md:col-span-2 text-xs font-medium uppercase tracking-wider text-[#ff462e]">
                  {exp.period}
                </div>
                <p className="md:col-span-6 text-sm leading-relaxed text-white/60">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== 08 // AWARDS ==================== */}
        <section className="py-12 sm:py-20">
          <SectionHeader index="08" label="//Awards" tag="Recognition" />

          <h2 className="mt-12 mb-10 font-display text-4xl sm:text-6xl font-semibold uppercase tracking-tight text-white">
            AWARDS
          </h2>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {AWARDS.map((award) => (
              <div
                key={award.org}
                className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-white">
                    {award.org}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-wider text-white/50">
                    {award.title}
                  </p>
                </div>
                <div className="md:col-span-2 text-xs font-medium uppercase tracking-wider text-[#ff462e] tabular-nums">
                  {award.year}
                </div>
                <p className="md:col-span-6 text-sm leading-relaxed text-white/60">
                  {award.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== 09 // PRICING ==================== */}
        <section className="py-12 sm:py-20">
          <SectionHeader index="09" label="//Pricing" tag="Best Plans" />

          <div className="mt-12 text-center">
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold uppercase tracking-tight text-white">
              BIG OR SMALL?
              <br />
              <span className="text-white/60">i HAVE A PLAN.</span>
            </h2>
          </div>

          <PricingSection />
        </section>

        {/* ==================== 010 // STACK & TOOLS ==================== */}
        <section className="py-12 sm:py-20">
          <SectionHeader index="010" label="//Title" tag="Sub Title" />

          <h2 className="mt-12 mb-10 font-display text-4xl sm:text-6xl font-semibold tracking-tight text-white">
            Stack &amp; Tools
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STACK_TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-6"
              >
                <div>
                  <div className="overflow-hidden rounded-xl bg-[#161616]">
                    <img
                      src={tool.image}
                      alt={tool.name}
                      className="h-44 w-full object-cover"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between">
                    <div>
                      <h3 className="font-display text-xl font-medium text-white">
                        {tool.name}
                      </h3>
                      <p className="text-xs uppercase tracking-wider text-white/50">
                        {tool.role}
                      </p>
                    </div>
                    <span className="font-display text-2xl font-semibold text-[#ff462e]">
                      {tool.metric}
                    </span>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-white/60">
                    {tool.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== 011 // TESTIMONIALS ==================== */}
        <section className="py-12 sm:py-20">
          <SectionHeader index="011" label="//Testimonial" tag="Voices" />

          <h2 className="mt-12 mb-10 font-display text-4xl sm:text-6xl font-semibold tracking-tight text-white">
            Trusted By
            <br />
            International Brands
          </h2>

          <div className="space-y-6 overflow-hidden py-4">
            <div className="animate-marquee-slow flex gap-6">
              {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
                <div
                  key={`t1-${idx}`}
                  className="w-[340px] sm:w-[400px] shrink-0 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="h-12 w-12 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-display text-sm font-medium text-white">
                          {t.name}
                        </h4>
                        <p className="text-[11px] text-white/50">{t.role}</p>
                      </div>
                    </div>
                    <img
                      src={t.logo}
                      alt=""
                      className="h-6 w-auto opacity-80"
                    />
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-white/75">
                    {t.quote}
                  </p>
                </div>
              ))}
            </div>

            <div className="animate-marquee-reverse flex gap-6">
              {[...TESTIMONIALS.slice().reverse(), ...TESTIMONIALS.slice().reverse()].map(
                (t, idx) => (
                  <div
                    key={`t2-${idx}`}
                    className="w-[340px] sm:w-[400px] shrink-0 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-6 sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className="h-12 w-12 rounded-full object-cover"
                        />
                        <div>
                          <h4 className="font-display text-sm font-medium text-white">
                            {t.name}
                          </h4>
                          <p className="text-[11px] text-white/50">{t.role}</p>
                        </div>
                      </div>
                      <img
                        src={t.logo}
                        alt=""
                        className="h-6 w-auto opacity-80"
                      />
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-white/75">
                      {t.quote}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* ==================== 012 // FAQ ==================== */}
        <section className="py-12 sm:py-20">
          <SectionHeader index="012" label="//FAQ" tag="Concerns" />

          <h2 className="mt-12 mb-10 font-display text-4xl sm:text-6xl font-semibold tracking-tight text-white">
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
