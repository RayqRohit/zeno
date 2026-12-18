import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import GridLines from "@/components/GridLines";
import Navbar from "@/components/Navbar";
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

  return (
    <div className="relative min-h-screen text-white">
      <GridLines />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-[1100px] px-4 pt-14 pb-24 sm:px-6 sm:pt-20 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-display text-xs sm:text-sm uppercase tracking-[0.06em] text-white/60 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back To Articles
        </Link>

        <header className="mt-10 text-center">
          <p className="font-display text-xs sm:text-sm uppercase tracking-[0.08em] text-white/50">
            {post.date}
          </p>
          <h1 className="mt-4 font-display text-4xl sm:text-6xl lg:text-[84px] font-semibold uppercase leading-[0.94] tracking-[-0.02em] text-white">
            {post.title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-sans text-base sm:text-lg leading-relaxed text-white/70">
            {post.summary}
          </p>
        </header>

        <div className="mt-12 overflow-hidden rounded-[10px] bg-[#161616]">
          <img
            src={post.image}
            alt={post.alt}
            className="h-[340px] w-full object-cover sm:h-[520px] lg:h-[620px]"
          />
        </div>

        <article className="mx-auto mt-14 max-w-2xl space-y-6 font-sans text-base sm:text-lg leading-relaxed text-white/75">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </article>
      </main>

      <Footer />
    </div>
  );
}
