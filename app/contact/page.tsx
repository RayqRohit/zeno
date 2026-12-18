import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import GridLines from "@/components/GridLines";
import Navbar from "@/components/Navbar";

export default function ContactPage() {
  return (
    <div className="relative min-h-screen text-white">
      <GridLines />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-[1480px] px-4 pt-12 pb-20 sm:px-6 sm:pt-16 lg:px-8">
        {/* Top 2-Column Split: Form Left + Portrait Right */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-6 lg:pt-8">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[64px] font-semibold uppercase leading-[1.02] tracking-[-0.02em] text-white">
              RING A BELL!
            </h1>
            <p className="mt-3 max-w-md text-base sm:text-[18px] leading-relaxed text-white/50">
              Reach out and let&apos;s create something amazing together.
              Let&apos;s achieve greatness.
            </p>

            <div className="mt-12 sm:mt-14">
              <ContactForm />
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[10px] bg-[#161616]">
              <img
                src="https://framerusercontent.com/images/zEpDXPZC2eQXAP6zacJ2FgCv4.jpg?scale-down-to=2048"
                alt="Man"
                className="h-[480px] w-full object-cover sm:h-[600px] lg:h-[740px]"
              />
            </div>
          </div>
        </div>

        {/* Contact Details Row */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-y border-white/[0.08] py-12 sm:grid-cols-2 sm:py-16 lg:mt-28 lg:grid-cols-4">
          <div>
            <p className="font-display text-xs sm:text-[13px] font-medium uppercase tracking-[0.06em] text-white/45">
              FOLLOW ME
            </p>
            <div className="mt-6 flex flex-col gap-3.5 font-display text-base sm:text-[18px] font-semibold uppercase tracking-[0.01em] text-white">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white/70"
              >
                Instagram <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://dribbble.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white/70"
              >
                Dribbble <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white/70"
              >
                Twitter <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="font-display text-xs sm:text-[13px] font-medium uppercase tracking-[0.06em] text-white/45">
              CURRENT LOCATION
            </p>
            <div className="mt-6 space-y-3 font-display text-base sm:text-[18px] font-semibold uppercase tracking-[0.01em] text-white">
              <p>49th St. Los Angeles,</p>
              <p>California(CA), 90011</p>
              <p>United States</p>
            </div>
          </div>

          <div>
            <p className="font-display text-xs sm:text-[13px] font-medium uppercase tracking-[0.06em] text-white/45">
              PHONE
            </p>
            <div className="mt-6 space-y-3.5 font-display text-base sm:text-[18px] font-semibold uppercase tracking-[0.01em] text-white">
              <p>
                <span className="mr-3 text-white/90">USA</span> +1 13945 88734
              </p>
              <p>
                <span className="mr-3 text-white/90">AUS</span> +1 14945 78297
              </p>
            </div>
          </div>

          <div>
            <p className="font-display text-xs sm:text-[13px] font-medium uppercase tracking-[0.06em] text-white/45">
              EMAIL ME
            </p>
            <div className="mt-6 space-y-3.5 font-display text-base sm:text-[18px] font-semibold uppercase tracking-[0.01em] text-white">
              <p>Hello@Greyola.design</p>
              <p>Zeny@greyola.com</p>
            </div>
          </div>
        </div>
      </main>

      <Footer compact />
    </div>
  );
}
