import Link from "next/link";
import Header from "@/components/Header";

export default function SportsAcademyPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      {/* =====================================================
          COMING SOON HERO
      ====================================================== */}
      <section className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-black text-white">
        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 py-20 sm:px-10 lg:px-12">
          <div className="max-w-[850px]">
            {/* Label */}
            <div className="mb-6 flex items-center gap-3">
              

              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-white">
                HyveSports Academy
              </p>
            </div>

            {/* Heading */}
            <h1 className="text-6xl font-black uppercase leading-[0.82] tracking-[-0.055em] sm:text-7xl md:text-8xl lg:text-[110px]">
              Coming
              <br />
              <span className="text-[#FFD400]">Soon.</span>
            </h1>

            {/* Description */}
            <p className="mt-8 max-w-[600px] text-sm leading-6 text-white/60 sm:text-base">
              We&apos;re building something exciting for the next generation
              of athletes. HyveSports Academy is coming soon with programs
              designed to help athletes learn, develop, and perform.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/events"
                className="inline-flex items-center gap-4 bg-[#FFD400] px-6 py-4 text-[9px] font-black uppercase text-black transition-all duration-300 hover:bg-white"
              >
                Explore Events
                <span>→</span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-4 border border-white/30 px-6 py-4 text-[9px] font-black uppercase text-white transition-all duration-300 hover:border-[#FFD400] hover:bg-[#FFD400] hover:text-black"
              >
                Get In Touch
                <span>→</span>
              </Link>
            </div>

            {/* Bottom statement */}
            <div className="mt-16 flex items-center gap-3">
              

              <p className="text-[8px] font-black uppercase tracking-[0.16em] text-white/40">
                Sports. Community. Experience.
              </p>
            </div>
          </div>
        </div>

        {/* Corner branding */}
        <div className="absolute bottom-8 right-8 text-right">
          <p className="text-[9px] font-black uppercase tracking-[0.15em] text-[#FFD400]">
            HYVESPORTS
          </p>

          <p className="mt-1 text-[7px] font-bold uppercase tracking-[0.12em] text-white/30">
            SPORTS ACADEMY
          </p>
        </div>
      </section>
    </main>
  );
}