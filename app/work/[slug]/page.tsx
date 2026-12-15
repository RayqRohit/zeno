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
        <section className="pt-12 pb-12 sm:pt-20 sm:pb-16">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#ff462e]">
            {project.date}
          </p>

          <div className="mt-4 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-semibold tracking-tight text-white">
              {project.title}
            </h1>
            <a
              href="#case-study"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/40 px-7 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-all hover:border-white hover:bg-white hover:text-black"
            >
              <span>Live Preview</span>
              <span>↗</span>
            </a>
          </div>

          <p className="mt-8 max-w-2xl text-base sm:text-lg leading-relaxed text-white/65">
            {project.summary}
          </p>

          {/* Metadata Row */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-y border-white/[0.08] py-8 sm:grid-cols-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-white/45">
                Year
              </p>
              <p className="mt-2 font-display text-lg font-medium text-white tabular-nums">
                {project.year}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-white/45">
                Client
              </p>
              <p className="mt-2 font-display text-lg font-medium text-white">
                {project.client}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-white/45">
                Category
              </p>
              <p className="mt-2 font-display text-lg font-medium text-white">
                {project.category}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-white/45">
                Product Duration
              </p>
              <p className="mt-2 font-display text-lg font-medium text-white">
                {project.duration}
              </p>
            </div>
          </div>

          {/* Hero Image */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#161616]">
            <img
              src={project.heroImage}
              alt={project.title}
              className="h-[360px] sm:h-[580px] lg:h-[680px] w-full object-cover"
            />
          </div>
        </section>

        {/* Case Study Sections */}
        <section id="case-study" className="py-12 space-y-16">
          {[
            { label: "Research", text: project.research },
            { label: "Design", text: project.design },
            { label: "Development", text: project.development },
            { label: "Concept", text: project.concept },
          ].map((block, idx) => (
            <div key={block.label} className="space-y-10">
              <div className="grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-10 md:grid-cols-12">
                <h2 className="md:col-span-4 font-display text-2xl sm:text-3xl font-medium text-white">
                  {block.label}
                </h2>
                <p className="md:col-span-8 text-base leading-relaxed text-white/65">
                  {block.text}
                </p>
              </div>
              {project.gallery[idx] && (
                <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#161616]">
                  <img
                    src={project.gallery[idx]}
                    alt={`${project.title} ${block.label}`}
                    className="h-[320px] sm:h-[540px] w-full object-cover"
                  />
                </div>
              )}
            </div>
          ))}
        </section>

        {/* More Works */}
        <section className="py-12 sm:py-20">
          <h2 className="mb-10 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white">
            More Works
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {moreWorks.map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className="group block overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0f0f0f] transition-colors hover:border-white/25"
              >
                <div className="overflow-hidden bg-[#161616]">
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="h-[280px] sm:h-[360px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between p-6">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-white group-hover:text-[#ff462e] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.06em] text-white/50">
                      {item.category}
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

        {/* FAQ */}
        <section className="py-12 sm:py-20">
          <SectionHeader index="03" label="//FAQ" tag="Concerns" />
          <h2 className="mt-12 mb-10 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white">
            Frequently Asked Questions
          </h2>
          <FaqAccordion />
        </section>
      </main>

      <Footer />
    </div>
  );
}
