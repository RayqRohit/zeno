import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import GridLines from "@/components/GridLines";
import { FaqAccordion } from "@/components/InteractiveSections";
import Navbar from "@/components/Navbar";
import SectionHeader from "@/components/SectionHeader";
import { BLOG_POSTS } from "@/lib/data";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const moreBlogs = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="relative min-h-screen text-white">
      <GridLines />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-[1480px] px-4 pt-12 pb-24 sm:px-6 sm:pt-16 lg:px-8">
        {/* Top 2-Column Split: Title & Summary Left + Author/Read/Category Right */}
        <header className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-display text-xs sm:text-sm font-medium uppercase tracking-[0.06em] text-white/50">
              {post.shortDate}
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold uppercase leading-[1.02] tracking-[-0.02em] text-white">
              {post.title}
            </h1>
            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-white/55">
              {post.summary}
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 divide-y divide-white/[0.08] border-b border-white/[0.08]">
            <div className="flex items-center justify-between py-4">
              <span className="font-display text-xs sm:text-sm uppercase tracking-[0.06em] text-white/45">
                AUTHOR
              </span>
              <span className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.01em] text-white">
                {post.author}
              </span>
            </div>
            <div className="flex items-center justify-between py-4">
              <span className="font-display text-xs sm:text-sm uppercase tracking-[0.06em] text-white/45">
                READ
              </span>
              <span className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.01em] text-white">
                {post.readTime}
              </span>
            </div>
            <div className="flex items-center justify-between py-4">
              <span className="font-display text-xs sm:text-sm uppercase tracking-[0.06em] text-white/45">
                CATEGORY
              </span>
              <span className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.01em] text-white">
                {post.category}
              </span>
            </div>
          </div>
        </header>

        {/* Full-Width Hero Image */}
        <div className="mt-12 overflow-hidden rounded-[10px] bg-[#161616] sm:mt-16">
          <img
            src={post.heroImage}
            alt={post.alt}
            className="h-[340px] w-full object-cover sm:h-[520px] lg:h-[640px]"
          />
        </div>

        {/* Article Body */}
        <article className="mt-16 space-y-16 sm:mt-24">
          {post.sections.map((section, idx) => (
            <div key={idx} className="space-y-12">
              <div className="mx-auto max-w-[1160px] space-y-5">
                <h2 className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[-0.01em] text-white">
                  {section.heading}
                </h2>

                <div className="space-y-5 text-sm sm:text-base leading-relaxed text-white/55">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {section.callout && (
                  <p className="pt-1 text-sm sm:text-base text-white/55">
                    {section.callout}
                  </p>
                )}
              </div>

              {section.images && section.images.length > 0 && (
                <div
                  className={`grid gap-6 border-y border-white/[0.08] py-10 sm:py-14 ${section.images.length > 1
                    ? "grid-cols-1 md:grid-cols-2"
                    : "grid-cols-1"
                    }`}
                >
                  {section.images.map((imgSrc, imgIdx) => (
                    <div
                      key={imgIdx}
                      className="overflow-hidden rounded-[10px] bg-[#161616]"
                    >
                      <img
                        src={imgSrc}
                        alt={section.heading}
                        className="h-[340px] w-full object-cover sm:h-[480px] lg:h-[580px]"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </article>

        {/* More Blogs */}
        <section className="mt-20 border-t border-white/[0.08] pt-14 sm:mt-24 sm:pt-16">
          <div className="relative mb-14 sm:mb-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-8">
                  {[0, 1, 2, 3].map((i) => (
                    <span
                      key={i}
                      className={`font-display text-5xl sm:text-7xl lg:text-[96px] font-semibold uppercase leading-none tracking-[-0.02em] ${i % 2 === 0 ? "text-white" : "text-white/40"
                        }`}
                    >
                      MORE BLOGS
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {moreBlogs.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group block"
              >
                <div className="overflow-hidden rounded-[10px] bg-[#161616]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-[360px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[420px]"
                  />
                </div>
                <div className="mt-4 flex flex-col gap-1">
                  <h3 className="font-display text-lg sm:text-xl font-medium tracking-[-0.01em] text-white">
                    {item.title}
                  </h3>
                  <p className="font-display text-xs sm:text-sm font-normal text-white/50">
                    {item.date}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 03 // FAQ */}
        <section className="mt-24 pt-10 sm:mt-32 sm:pt-14">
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
