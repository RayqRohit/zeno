import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import GridLines from "@/components/GridLines";
import { FaqAccordion } from "@/components/InteractiveSections";
import Navbar from "@/components/Navbar";
import SectionHeader from "@/components/SectionHeader";
import { PROJECTS } from "@/lib/data";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const moreWorks = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <div className="relative min-h-screen text-white">
      <GridLines />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <section className="pt-14 pb-4 sm:pt-24 sm:pb-6 text-center">
          <p className="font-display text-xs sm:text-sm font-medium uppercase tracking-[0.08em] text-white/50">
            {project.date}
          </p>

          <h1 className="mt-4 font-display text-5xl sm:text-7xl lg:text-[104px] font-semibold uppercase leading-[0.95] tracking-[-0.02em] text-white">
            {project.title}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/60">
            {project.summary}
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href="#case-study"
              className="font-display inline-flex items-center justify-center rounded-full bg-white px-9 py-4 text-[15px] sm:text-[18px] font-semibold uppercase leading-[20px] tracking-[0px] text-black transition-all duration-300 hover:bg-[#ff462e] hover:text-white"
            >
              LIVE PREVIEW
            </a>
          </div>

          {/* Hero Image */}
          <div className="mt-14 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#161616]">
            <img
              src={project.heroImage}
              alt={project.title}
              className="h-[360px] sm:h-[580px] lg:h-[680px] w-full object-cover"
            />
          </div>

          {/* Metadata Row */}
          <div className="relative z-20 mt-20 sm:mt-24 overflow-hidden border-y border-white/[0.08] bg-black py-8 sm:py-10 text-left">
            <div
              aria-hidden="true"
              className="bg-noise-pattern pointer-events-none absolute inset-0 opacity-[0.06]"
            />
            <div className="relative z-10 grid grid-cols-2 gap-8 sm:flex sm:items-start sm:justify-between">
              <div>
                <p className="text-xs sm:text-sm uppercase tracking-[0.08em] text-white/45">
                  Year
                </p>
                <p className="mt-2.5 font-display text-xl sm:text-2xl font-semibold uppercase text-white tabular-nums">
                  {project.year}
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm uppercase tracking-[0.08em] text-white/45">
                  Client
                </p>
                <p className="mt-2.5 font-display text-xl sm:text-2xl font-semibold uppercase text-white">
                  {project.client}
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm uppercase tracking-[0.08em] text-white/45">
                  Category
                </p>
                <p className="mt-2.5 font-display text-xl sm:text-2xl font-semibold uppercase text-white">
                  {project.category}
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm uppercase tracking-[0.08em] text-white/45">
                  Product Duration
                </p>
                <p className="mt-2.5 font-display text-xl sm:text-2xl font-semibold uppercase text-white">
                  {project.duration}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Case Study Sections */}
        <section id="case-study" className="pt-2 pb-12 sm:pt-4 sm:pb-16 space-y-12 sm:space-y-16">
          {/* Research + Design */}
          <div className="divide-y divide-white/[0.08]">
            {[
              { label: "RESEARCH", text: project.research },
              { label: "DESIGN", text: project.design },
            ].map((block) => (
              <div
                key={block.label}
                className="grid grid-cols-1 gap-6 py-8 sm:py-10 md:grid-cols-12"
              >
                <h2 className="md:col-span-6 font-display text-base sm:text-lg font-semibold uppercase tracking-[0.02em] text-white">
                  {block.label}
                </h2>
                <p className="md:col-span-6 text-base sm:text-[18px] leading-relaxed text-white/60">
                  {block.text}
                </p>
              </div>
            ))}
          </div>

          {/* Gallery Image 1 after Design */}
          {project.gallery[0] && (
            <div className="overflow-hidden rounded-2xl bg-[#161616]">
              <img
                src={project.gallery[0]}
                alt={`${project.title} Design`}
                className="h-[320px] sm:h-[540px] lg:h-[640px] w-full object-cover"
              />
            </div>
          )}

          {/* Development + Gallery Image 2 */}
          <div className="space-y-10">
            <div className="grid grid-cols-1 gap-6 border-t border-white/[0.08] py-8 sm:py-10 md:grid-cols-12">
              <h2 className="md:col-span-6 font-display text-base sm:text-lg font-semibold uppercase tracking-[0.02em] text-white">
                DEVELOPMENT
              </h2>
              <p className="md:col-span-6 text-base sm:text-[18px] leading-relaxed text-white/60">
                {project.development}
              </p>
            </div>
            {project.gallery[1] && (
              <div className="overflow-hidden rounded-2xl bg-[#161616]">
                <img
                  src={project.gallery[1]}
                  alt={`${project.title} Development`}
                  className="h-[320px] sm:h-[540px] lg:h-[640px] w-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Concept + Gallery Image 3 */}
          <div className="space-y-10">
            <div className="grid grid-cols-1 gap-6 border-t border-white/[0.08] py-8 sm:py-10 md:grid-cols-12">
              <h2 className="md:col-span-6 font-display text-base sm:text-lg font-semibold uppercase tracking-[0.02em] text-white">
                CONCEPT
              </h2>
              <p className="md:col-span-6 text-base sm:text-[18px] leading-relaxed text-white/60">
                {project.concept}
              </p>
            </div>
            {project.gallery[2] && (
              <div className="overflow-hidden rounded-2xl bg-[#161616]">
                <img
                  src={project.gallery[2]}
                  alt={`${project.title} Concept`}
                  className="h-[320px] sm:h-[540px] lg:h-[640px] w-full object-cover"
                />
              </div>
            )}
          </div>
        </section>

        {/* More Works */}
        <section className="mt-16 border-t border-white/[0.08] pt-14 pb-12 sm:mt-20 sm:pt-16 sm:pb-20">
          {/* Scrolling MORE WORKS Marquee */}
          <div className="relative mb-14 sm:mb-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-8">
                  {[0, 1, 2, 3].map((i) => (
                    <span
                      key={i}
                      className={`font-display text-5xl sm:text-7xl lg:text-[96px] font-semibold uppercase leading-none tracking-[-0.02em] ${
                        i % 2 === 0 ? "text-white" : "text-white/40"
                      }`}
                    >
                      MORE WORKS
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {moreWorks.map((item) => {
              const projectIndex = PROJECTS.findIndex(
                (p) => p.slug === item.slug
              );
              return (
                <Link
                  key={item.slug}
                  href={`/work/${item.slug}`}
                  className="group block"
                >
                  <div className="overflow-hidden rounded-xl bg-[#161616]">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="h-[320px] sm:h-[420px] lg:h-[460px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between">
                    <div className="flex items-start gap-12 sm:gap-20">
                      <div className="mt-2.5 flex items-center gap-2">
                        {PROJECTS.map((_, dotIdx) => (
                          <span
                            key={dotIdx}
                            className={`h-2 w-2 rounded-full ${
                              dotIdx <= projectIndex
                                ? "bg-white"
                                : "bg-white/25"
                            }`}
                          />
                        ))}
                      </div>
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-medium text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 font-display text-xs sm:text-[13px] uppercase tracking-[0.06em] text-white/45">
                          {item.category}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="mt-1 h-6 w-6 text-white/80 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 03 // FAQ */}
        <section className="py-12 sm:py-20">
          <SectionHeader index="03" label="//FAQ" tag="Concerns" />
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
