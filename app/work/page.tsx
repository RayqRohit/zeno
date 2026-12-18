import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Footer from "@/components/Footer";
import GridLines from "@/components/GridLines";
import { FaqAccordion } from "@/components/InteractiveSections";
import Navbar from "@/components/Navbar";
import SectionHeader from "@/components/SectionHeader";
import { PROJECTS } from "@/lib/data";

export default function WorkPage() {
  return (
    <div className="relative min-h-screen text-white">
      <GridLines />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-[1480px] px-4 pt-16 pb-24 sm:px-6 sm:pt-24 lg:px-8">
        {/* Top Header */}
        <div className="text-center">
          <p className="font-display text-sm sm:text-base font-medium uppercase tracking-[0.08em] text-white/50 tabular-nums">
            (2022 - 2025)
          </p>
          <h1 className="mt-4 font-display text-5xl sm:text-7xl lg:text-[124px] xl:text-[140px] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-white">
            SELECTED
            <br />
            FILMS
          </h1>
        </div>

        {/* Staggered Portfolio Grid */}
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
                          className={`h-2 w-2 rounded-full ${
                            dotIdx <= idx ? "bg-white" : "bg-white/25"
                          }`}
                        />
                      ))}
                    </div>
                    <div>
                      <h2 className="font-display text-lg sm:text-xl font-medium text-white">
                        {project.title}
                      </h2>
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

        {/* 02 // FAQ */}
        <section className="mt-20 pt-10 sm:mt-28 sm:pt-14">
          <SectionHeader index="02" label="//FAQ" tag="Production" />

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
