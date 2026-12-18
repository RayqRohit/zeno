import Link from "next/link";
import Footer from "@/components/Footer";
import GridLines from "@/components/GridLines";
import { FaqAccordion } from "@/components/InteractiveSections";
import Navbar from "@/components/Navbar";
import SectionHeader from "@/components/SectionHeader";
import { BLOG_POSTS } from "@/lib/data";

export default function BlogPage() {
  return (
    <div className="relative min-h-screen text-white">
      <GridLines />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-[1480px] px-4 pt-16 pb-24 sm:px-6 sm:pt-24 lg:px-8">
        {/* Top Header */}
        <div className="text-center">
          <p className="font-display text-sm sm:text-base font-medium uppercase tracking-[0.08em] text-white/50 tabular-nums">
            (2021 - 2025)
          </p>
          <h1 className="mt-4 font-display text-5xl sm:text-7xl lg:text-[124px] xl:text-[140px] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-white">
            LATEST
            <br />
            ARTICLES
          </h1>
        </div>

        {/* Articles Grid (3 Columns on Desktop) */}
        <div className="mt-20 grid grid-cols-1 gap-x-6 gap-y-12 sm:mt-24 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block"
            >
              <div className="overflow-hidden rounded-[10px] bg-[#161616]">
                <img
                  src={post.image}
                  alt={post.alt}
                  className="h-[400px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[460px] lg:h-[500px]"
                />
              </div>
              <div className="mt-4 flex flex-col gap-1">
                <h2 className="font-display text-lg sm:text-xl font-medium tracking-[-0.01em] text-white">
                  {post.title}
                </h2>
                <p className="font-display text-xs sm:text-sm font-normal text-white/50">
                  {post.date}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* 02 // FAQ */}
        <section className="mt-24 pt-10 sm:mt-32 sm:pt-14">
          <SectionHeader index="02" label="//FAQ" tag="Concerns" />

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
