import Footer from "@/components/Footer";
import GridLines from "@/components/GridLines";
import { FaqAccordion } from "@/components/InteractiveSections";
import Navbar from "@/components/Navbar";
import SectionHeader from "@/components/SectionHeader";

export default function PhotographyPage() {
  return (
    <div className="relative min-h-screen text-white">
      <GridLines />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-[1480px] px-4 pt-16 pb-24 sm:px-6 sm:pt-24 lg:px-8">
        {/* Top Header */}
        <div className="text-center">
          <p className="font-display text-xs sm:text-sm font-medium uppercase tracking-[0.08em] text-white/50">
            KLYRO ARCHIVE
          </p>
          <h1 className="mt-4 font-display text-5xl sm:text-7xl lg:text-[124px] xl:text-[140px] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-white">
            STILLS &amp;
            <br />
            FRAMES
          </h1>
        </div>

        {/* 5-Row Bento Photography Gallery */}
        <div className="mt-16 flex flex-col gap-6 sm:mt-24">
          {/* Row 1: Full-width banner */}
          <div className="overflow-hidden rounded-[10px] bg-[#161616]">
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1800&q=85"
              alt="Nocturnal Automotive Commercial Still"
              className="h-[260px] w-full object-cover sm:h-[460px] lg:h-[640px]"
            />
          </div>

          {/* Row 2: 2 equal columns */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-[10px] bg-[#161616]">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85"
                alt="Monochrome Editorial Portrait"
                className="h-[340px] w-full object-cover sm:h-[480px] lg:h-[580px]"
              />
            </div>
            <div className="overflow-hidden rounded-[10px] bg-[#161616]">
              <img
                src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85"
                alt="Live Concert Stage Lighting"
                className="h-[340px] w-full object-cover sm:h-[480px] lg:h-[580px]"
              />
            </div>
          </div>

          {/* Row 3: Left 2 stacked + Right 1 tall */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-6">
              <div className="overflow-hidden rounded-[10px] bg-[#161616]">
                <img
                  src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=85"
                  alt="Cinema Camera Rig on Set"
                  className="h-[240px] w-full object-cover sm:h-[300px] lg:h-[340px]"
                />
              </div>
              <div className="overflow-hidden rounded-[10px] bg-[#161616]">
                <img
                  src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1200&q=85"
                  alt="Anamorphic Film Projection"
                  className="h-[240px] w-full object-cover sm:h-[300px] lg:h-[340px]"
                />
              </div>
            </div>
            <div className="relative h-[460px] overflow-hidden rounded-[10px] bg-[#161616] md:h-full">
              <img
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85"
                alt="High-Contrast Fashion Editorial"
                className="h-full w-full object-cover md:absolute md:inset-0"
              />
            </div>
          </div>

          {/* Row 4: Full-width banner */}
          <div className="overflow-hidden rounded-[10px] bg-[#161616]">
            <img
              src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1800&q=85"
              alt="Alpine Expedition Documentary Frame"
              className="h-[260px] w-full object-cover sm:h-[460px] lg:h-[640px]"
            />
          </div>

          {/* Row 5: Left 1 tall + Right 2 stacked */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="relative h-[460px] overflow-hidden rounded-[10px] bg-[#161616] md:h-full">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85"
                alt="Studio Fashion Silhouette"
                className="h-full w-full object-cover md:absolute md:inset-0"
              />
            </div>
            <div className="flex flex-col gap-6">
              <div className="overflow-hidden rounded-[10px] bg-[#161616]">
                <img
                  src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85"
                  alt="Medium Format Lens Detail"
                  className="h-[240px] w-full object-cover sm:h-[300px] lg:h-[340px]"
                />
              </div>
              <div className="overflow-hidden rounded-[10px] bg-[#161616]">
                <img
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
                  alt="Sports Car Studio Lighting"
                  className="h-[240px] w-full object-cover sm:h-[300px] lg:h-[340px]"
                />
              </div>
            </div>
          </div>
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
