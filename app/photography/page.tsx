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
            PHOTOGRAPHY
          </p>
          <h1 className="mt-4 font-display text-5xl sm:text-7xl lg:text-[124px] xl:text-[140px] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-white">
            GALLERY
            <br />
            HIGHLIGHTS
          </h1>
        </div>

        {/* 5-Row Bento Photography Gallery */}
        <div className="mt-16 flex flex-col gap-6 sm:mt-24">
          {/* Row 1: Full-width banner */}
          <div className="overflow-hidden rounded-[10px] bg-[#161616]">
            <img
              src="https://framerusercontent.com/images/AXOS1RPyWj5E2VIm0nV9pEwztc.jpg?scale-down-to=2048"
              alt="Man Workout"
              className="h-[260px] w-full object-cover sm:h-[460px] lg:h-[640px]"
            />
          </div>

          {/* Row 2: 2 equal columns */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-[10px] bg-[#161616]">
              <img
                src="https://framerusercontent.com/images/3GYR89K4ORceO5rSLOfAda8dmM.jpeg"
                alt="Snow Gliding"
                className="h-[340px] w-full object-cover sm:h-[480px] lg:h-[580px]"
              />
            </div>
            <div className="overflow-hidden rounded-[10px] bg-[#161616]">
              <img
                src="https://framerusercontent.com/images/LDCWI3S7hUu9mIo9jDOyatwvq8k.jpg?scale-down-to=2048"
                alt="Woman And Dog"
                className="h-[340px] w-full object-cover sm:h-[480px] lg:h-[580px]"
              />
            </div>
          </div>

          {/* Row 3: Left 2 stacked + Right 1 tall */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-6">
              <div className="overflow-hidden rounded-[10px] bg-[#161616]">
                <img
                  src="https://framerusercontent.com/images/EHEjFFKoJs9qAEeCogTaa5yhVQ.jpg?scale-down-to=2048"
                  alt="Woman Workout"
                  className="h-[240px] w-full object-cover sm:h-[300px] lg:h-[340px]"
                />
              </div>
              <div className="overflow-hidden rounded-[10px] bg-[#161616]">
                <video
                  src="https://framerusercontent.com/assets/o03WKETOylCLv1phXY6ppDB7ABk.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-[240px] w-full object-cover sm:h-[300px] lg:h-[340px]"
                />
              </div>
            </div>
            <div className="relative h-[460px] overflow-hidden rounded-[10px] bg-[#161616] md:h-full">
              <img
                src="https://framerusercontent.com/images/lx6khhgE0jyhLDYaQYbfgxiEWFw.jpg?scale-down-to=2048"
                alt="Retro Car"
                className="h-full w-full object-cover md:absolute md:inset-0"
              />
            </div>
          </div>

          {/* Row 4: Full-width banner */}
          <div className="overflow-hidden rounded-[10px] bg-[#161616]">
            <img
              src="https://framerusercontent.com/images/cZ0bg5LLPT23Snm7qbRJTVb5mg.jpg?scale-down-to=2048"
              alt="Man Cycling"
              className="h-[260px] w-full object-cover sm:h-[460px] lg:h-[640px]"
            />
          </div>

          {/* Row 5: Left 1 tall + Right 2 stacked */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="relative h-[460px] overflow-hidden rounded-[10px] bg-[#161616] md:h-full">
              <img
                src="https://framerusercontent.com/images/aM3ifzsvSSLTZaMJnJsFvC6Dec.jpg?scale-down-to=4096"
                alt="Man And Woman"
                className="h-full w-full object-cover md:absolute md:inset-0"
              />
            </div>
            <div className="flex flex-col gap-6">
              <div className="overflow-hidden rounded-[10px] bg-[#161616]">
                <img
                  src="https://framerusercontent.com/images/yXIle99BqIoeoOMRaDBNi6LwBE.jpg?scale-down-to=2048"
                  alt="Eye"
                  className="h-[240px] w-full object-cover sm:h-[300px] lg:h-[340px]"
                />
              </div>
              <div className="overflow-hidden rounded-[10px] bg-[#161616]">
                <img
                  src="https://framerusercontent.com/images/DkEgnG42mdSbssjiw3COyhe4APQ.jpeg"
                  alt="Car Top Shot"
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
