import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import GridLines from "@/components/GridLines";
import Navbar from "@/components/Navbar";

export default function ContactPage() {
  return (
    <div className="relative min-h-screen text-white">
      <GridLines />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-[1480px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-4xl">
          <h1 className="font-display text-6xl sm:text-8xl lg:text-9xl font-semibold uppercase tracking-tight text-white">
            Ring a bell!
          </h1>
          <p className="mt-6 text-lg sm:text-2xl leading-relaxed text-white/65">
            Reach out and let&apos;s create something amazing together.
            Let&apos;s achieve greatness.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5 space-y-10 lg:pl-8">
            <div className="border-t border-white/[0.08] pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/50">
                CURRENT LOCATION
              </p>
              <p className="mt-3 text-base leading-relaxed text-white">
                49th St. Los Angeles,
                <br />
                California(CA), 90011
                <br />
                United States
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/50">
                Phone
              </p>
              <div className="mt-3 space-y-2 text-base text-white">
                <p>
                  <span className="text-white/50 mr-2">USA</span> +1 13945 88734
                </p>
                <p>
                  <span className="text-white/50 mr-2">AUS</span> +1 14945 78297
                </p>
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/50">
                EMAIL me
              </p>
              <div className="mt-3 space-y-2 text-base text-white">
                <p>Hello@Greyola.design</p>
                <p>Zeny@greyola.com</p>
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/50">
                FOLLOW ME
              </p>
              <div className="mt-3 flex gap-6 text-sm font-medium uppercase tracking-wider text-white">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ff462e] transition-colors"
                >
                  Instagram ↗
                </a>
                <a
                  href="https://dribbble.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ff462e] transition-colors"
                >
                  Dribbble ↗
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ff462e] transition-colors"
                >
                  Twitter ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
