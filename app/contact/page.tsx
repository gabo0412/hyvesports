import Link from "next/link";
import Header from "@/components/Header";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-black text-white">
        <div className="mx-auto flex min-h-[250px] max-w-[1440px] items-center px-6 sm:px-10 lg:min-h-[285px] lg:px-12">
          <div className="relative z-10 max-w-[620px]">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-[3px] w-6 bg-[#FFD400]" />

              <p className="text-[9px] font-black uppercase tracking-[0.15em] text-white">
                HyveSports
              </p>
            </div>

            <h1 className="text-5xl font-black uppercase leading-[0.88] tracking-[-0.045em] sm:text-6xl lg:text-[72px]">
              Get in
              <br />
              <span className="text-[#FFD400]">Touch.</span>
            </h1>

           <p className="mt-5 max-w-[520px] text-sm leading-6 text-white">
  Have a question, partnership idea, or event enquiry? We&apos;d love
  to hear from you.
</p>
          </div>

          {/* HERO PLACEHOLDER */}
          <div className="absolute right-0 top-0 hidden h-full w-[50%] bg-neutral-950 lg:block">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,212,0,0.12),transparent_35%),linear-gradient(135deg,#171717,#050505)]" />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center border border-[#FFD400]/50">
                  <span className="text-xl text-[#FFD400]">+</span>
                </div>

                <p className="text-[8px] font-black uppercase tracking-[0.15em] text-white/40">
                  Contact Image
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="bg-white px-6 py-10 sm:px-10 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-[1180px]">

          {/* BACK BUTTON */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-3 border border-black bg-black px-5 py-3 text-[9px] font-black uppercase tracking-wide text-white transition-all hover:bg-[#FFD400] hover:text-black"
            >
              <span className="text-sm">←</span>
              Back to Site
            </Link>
          </div>

          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">

            {/* LEFT — CONTACT DETAILS */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-[3px] w-6 bg-[#FFD400]" />

                <p className="text-[9px] font-black uppercase tracking-[0.15em] text-black">
                  Contact Details
                </p>
              </div>

              <h2 className="max-w-[500px] text-4xl font-black uppercase leading-[0.9] tracking-[-0.045em] text-black sm:text-5xl">
                Let&apos;s Start
                <br />
                a
                <br />
                <span className="text-[#FFD400]">Conversation.</span>
              </h2>

              <p className="mt-5 max-w-[500px] text-sm leading-6 text-black">
  Whether you&apos;re interested in an upcoming event, Sports
  Academy, partnership, or event management, send us a message.
</p>

              {/* EMAIL */}
              <div className="mt-8 border-b border-black/15 pb-4">
                <p className="text-[8px] font-black uppercase tracking-[0.15em] text-black">
                  Email
                </p>

                <p className="mt-2 text-sm font-black uppercase text-black">
                  HELLO@HYVESPORTS.COM
                </p>
              </div>

              {/* PHONE */}
              <div className="border-b border-black/15 py-4">
                <p className="text-[8px] font-black uppercase tracking-[0.15em] text-black">
                  Phone
                </p>

                <p className="mt-2 text-sm font-black uppercase text-black">
                  +63 XXX XXX XXXX
                </p>
              </div>

              {/* LOCATION */}
              <div className="border-b border-black/15 py-4">
                <p className="text-[8px] font-black uppercase tracking-[0.15em] text-black">
                  Location
                </p>

                <p className="mt-2 text-sm font-black uppercase text-black">
                  PHILIPPINES
                </p>
              </div>
            </div>

            {/* RIGHT — FORM */}
            <div className="bg-[#f7f7f5] p-6 sm:p-8 lg:p-9">

              <div className="mb-7">
                <p className="text-[9px] font-black uppercase tracking-[0.15em] text-black">
                  Send Us a Message
                </p>

                <h2 className="mt-2 text-3xl font-black uppercase leading-none tracking-[-0.04em] text-black">
                  Contact{" "}
                  <span className="text-[#FFD400]">
                    HyveSports.
                  </span>
                </h2>
              </div>

              <form className="space-y-5">

                {/* NAME + EMAIL */}
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-[8px] font-black uppercase tracking-wide text-black"
                    >
                      Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      className="h-11 w-full border border-black/20 bg-white px-3 text-sm text-black outline-none placeholder:text-black/40 focus:border-[#FFD400]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-[8px] font-black uppercase tracking-wide text-black"
                    >
                      Email
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Your email"
                      className="h-11 w-full border border-black/20 bg-white px-3 text-sm text-black outline-none placeholder:text-black/40 focus:border-[#FFD400]"
                    />
                  </div>
                </div>

                {/* COMPANY */}
                <div>
                  <label
                    htmlFor="company"
                    className="mb-2 block text-[8px] font-black uppercase tracking-wide text-black"
                  >
                    Company
                  </label>

                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Company / organization"
                    className="h-11 w-full border border-black/20 bg-white px-3 text-sm text-black outline-none placeholder:text-black/40 focus:border-[#FFD400]"
                  />
                </div>

                {/* SUBJECT */}
                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-[8px] font-black uppercase tracking-wide text-black"
                  >
                    Subject
                  </label>

                  <select
                    id="subject"
                    name="subject"
                    defaultValue=""
                    className="h-11 w-full border border-black/20 bg-white px-3 text-sm text-black outline-none focus:border-[#FFD400]"
                  >
                    <option value="" disabled>
                      Select an enquiry
                    </option>

                    <option value="events">
                      Upcoming Events
                    </option>

                    <option value="sports-academy">
                      Sports Academy
                    </option>

                    <option value="partnership">
                      Partnership
                    </option>

                    <option value="event-management">
                      Event Management
                    </option>

                    <option value="other">
                      Other
                    </option>
                  </select>
                </div>

                {/* MESSAGE */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-[8px] font-black uppercase tracking-wide text-black"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className="w-full resize-none border border-black/20 bg-white px-3 py-3 text-sm text-black outline-none placeholder:text-black/40 focus:border-[#FFD400]"
                  />
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="inline-flex items-center gap-4 bg-black px-6 py-3.5 text-[9px] font-black uppercase tracking-wide text-white transition-all hover:bg-[#FFD400] hover:text-black"
                >
                  Send Message
                  <span className="text-sm">→</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM YELLOW LINE */}
      <div className="h-3 bg-[#FFD400]" />
    </main>
  );
}