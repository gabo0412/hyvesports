import Link from "next/link";
import Header from "@/components/Header";

export default function PressPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      {/* =====================================================
          COMING SOON HERO
      ====================================================== */}
      <section className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-black text-white">
        {/* Background texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(45deg, rgba(255,212,0,0.08) 1px, transparent 1px), linear-gradient(-45deg, rgba(255,212,0,0.08) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />

        {/* Yellow glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-180px] top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[#FFD400]/10 blur-3xl"
        />

        {/* Diagonal black/yellow design */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[15%] top-[-20%] h-[150%] w-[90px] -skew-x-[22deg] bg-[#FFD400]/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[18%] top-0 h-full w-[5px] -skew-x-[18deg] bg-[#FFD400]"
        />

        {/* Dot pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[15%] right-[7%] h-[150px] w-[190px] opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle, #FFD400 1.3px, transparent 1.3px)",
            backgroundSize: "14px 14px",
          }}
        />

        {/* Small top-left dots */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[8%] top-[18%] h-[100px] w-[130px] opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, #FFD400 1.2px, transparent 1.2px)",
            backgroundSize: "13px 13px",
          }}
        />

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 py-20 sm:px-10 lg:px-12">
          <div className="max-w-[850px]">
            {/* Label */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FFD400]" />

              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-white">
                HyveSports Press &amp; Media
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
              Our Press &amp; Media hub is coming soon. Stay tuned for the
              latest HyveSports news, event stories, announcements, and
              community highlights.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/events"
                className="inline-flex items-center gap-4 bg-[#FFD400] px-6 py-4 text-[9px] font-black uppercase text-black transition-all duration-300 hover:bg-white"
              >
                View Events
                <span>→</span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-4 border border-white/30 px-6 py-4 text-[9px] font-black uppercase text-white transition-all duration-300 hover:border-[#FFD400] hover:bg-[#FFD400] hover:text-black"
              >
                Contact Us
                <span>→</span>
              </Link>
            </div>

            {/* Bottom statement */}
            <div className="mt-16 flex items-center gap-3">
              <span className="h-[3px] w-12 bg-[#FFD400]" />

              <p className="text-[8px] font-black uppercase tracking-[0.16em] text-white/40">
                Sport. Community. Experience.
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
            PRESS &amp; MEDIA
          </p>
        </div>
      </section>
    </main>
  );
}