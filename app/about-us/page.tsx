"use client";

import Header from "@/components/Header";
import { useState } from "react";

type AboutService = {
  title: string;
  image: string;
  description: string;
};

const aboutServices: AboutService[] = [
  {
    title: "Emerging Sports Development",
    image: "/images/hyve2.jpg",
    description:
      "Emerging Sports Development: Hyve Sports is at the forefront of promoting emerging sports in the Philippines and across Asia. We recognize the potential of these up-and-coming disciplines and work closely with athletes, governing bodies, and sponsors to introduce and nurture these sports. By providing platforms for competition, training programs, and infrastructure development, we help these sports thrive and gain recognition.",
  },
  {
    title: "Event Production & Management",
    image: "/images/hyve1.jpg",
    description:
      "Event Production and Management: Our expertise extends beyond the sporting domain. HyveSports boasts a team of skilled professionals experienced in event production and management. From venue selection and logistics planning to marketing and sponsorship acquisition, we ensure every aspect of an event is meticulously handled, guaranteeing a seamless and successful experience.",
  },
  {
    title: "Mass Participation Sporting Events",
    image: "/images/hyve3.jpg",
    description:
      "Mass Participation Sporting Events: We specialize in organizing large-scale sporting events that engage and unite people from diverse backgrounds. From marathons and triathlons to cycling races and obstacle courses, we excel in conceptualizing, planning, and executing events that encourage active lifestyles and foster a sense of camaraderie.",
  },
];

const newsItems = [
  {
    date: "MARCH 7, 2026",
    title: "Yakult 10-Miler expands to Cebu as Race marks 34th year",
    image: "/images/yakult-1.jpg",
  },
  {
    date: "MARCH 7, 2026",
    title: "Yakult 10-Miler expands to Cebu as Race marks 34th year",
    image: "/images/colorfest-p1.jpg",
  },
];

function GoldDots({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(circle, rgba(255,212,0,0.55) 2px, transparent 2.6px)",
        backgroundSize: "14px 14px",
      }}
    />
  );
}

function AboutServicesCarousel() {
  const [activeService, setActiveService] = useState(1);

  const goPrevious = () => {
    setActiveService((current) =>
      current === 0 ? aboutServices.length - 1 : current - 1,
    );
  };

  const goNext = () => {
    setActiveService((current) =>
      current === aboutServices.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#111111] px-0 pb-12 pt-10 text-white sm:pb-14 sm:pt-12 lg:pb-16 lg:pt-14">
      <GoldDots className="bottom-0 left-0 h-[190px] w-[230px] opacity-50 [mask-image:linear-gradient(to_top,black,transparent)]" />
      <GoldDots className="bottom-0 right-0 h-[190px] w-[230px] opacity-50 [mask-image:linear-gradient(to_top,black,transparent)]" />

      <div className="relative z-10">
        <h2 className="text-center text-[34px] font-black uppercase leading-none tracking-[-0.04em] sm:text-[40px] lg:text-[44px]">
          About Us
        </h2>

        <div className="relative mx-auto mt-10 h-[575px] w-full max-w-[1500px] overflow-hidden sm:mt-12 sm:h-[625px] lg:h-[660px]">
          <div
            className="absolute top-0 flex gap-[55px] transition-transform duration-500 ease-out"
            style={{
              left: "calc(50% - 210px)",
              transform: `translateX(-${activeService * 475}px)`,
            }}
          >
            {aboutServices.map((service, index) => {
              const isActive = index === activeService;

              return (
                <article
                  key={service.title}
                  className={`w-[420px] shrink-0 overflow-hidden rounded-[4px] border border-white/45 bg-black transition-all duration-500 sm:w-[420px] lg:w-[420px] ${
                    isActive
                      ? "scale-100 opacity-100"
                      : "scale-[0.96] opacity-65"
                  }`}
                >
                  <div className="relative h-[285px] overflow-hidden bg-black sm:h-[305px] lg:h-[325px]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-h-[295px] px-7 py-8 text-center sm:min-h-[315px] sm:px-8 lg:min-h-[325px]">
                    <h3 className="min-h-[54px] text-[20px] font-black uppercase leading-[1.05] tracking-[-0.02em] text-white sm:text-[21px] lg:text-[22px]">
                      {service.title}
                    </h3>

                    <p className="mx-auto mt-6 max-w-[365px] text-[12px] font-medium leading-[1.42] text-white sm:text-[12.5px] lg:text-[13px]">
                      {service.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="relative z-20 -mt-1 flex items-center justify-center gap-10 sm:gap-14">
          <button
            type="button"
            onClick={goPrevious}
            aria-label="Previous service"
            className="flex h-12 w-12 items-center justify-center text-white transition hover:text-[#FFD400]"
          >
            <span className="text-[32px] leading-none">◀</span>
          </button>

          <div className="flex items-center gap-3">
            {aboutServices.map((service, index) => (
              <button
                key={service.title}
                type="button"
                onClick={() => setActiveService(index)}
                aria-label={`Show ${service.title}`}
                className={`h-4 w-4 rounded-full transition ${
                  index === activeService ? "bg-[#FFD400]" : "bg-white"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next service"
            className="flex h-12 w-12 items-center justify-center text-white transition hover:text-[#FFD400]"
          >
            <span className="text-[32px] leading-none">▶</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function NewsCard({
  date,
  title,
  image,
}: {
  date: string;
  title: string;
  image: string;
}) {
  return (
    <article className="overflow-hidden border border-black/30 bg-white shadow-sm">
      <div className="relative h-[250px] overflow-hidden bg-black sm:h-[290px] lg:h-[330px]">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />

        <div className="absolute bottom-4 left-5 right-5">
          <p className="text-[11px] font-black uppercase text-white">{date}</p>

          <h3 className="mt-1.5 text-[16px] font-bold leading-[1.15] text-white sm:text-[17px]">
            {title}
          </h3>
        </div>
      </div>

      <div className="min-h-[330px] px-8 py-8 sm:min-h-[350px] sm:px-9">
        <p className="text-[13px] leading-[1.55] text-black">
          Lorem ipsum dolor sit amet consectetur adipiscing elit quo culpa
          officia id dolore ut dolor cum quibusdam proident sunt id pariatur
          corrupti imperdiet nostrud odio quo ex omnis culpa reprehenderit
          praesentium ipsum est in ad incidunt culpa officia id dolore ut.
        </p>

        <p className="mt-5 text-[13px] leading-[1.55] text-black">
          Lorem ipsum dolor sit amet consectetur adipiscing elit quo culpa
          officia id dolore ut dolor cum quibusdam proident sunt id pariatur
          corrupti imperdiet nostrud odio quo ex omnis culpa reprehenderit
          praesentium ipsum est in ad incidunt culpa officia id dolore ut.
        </p>

        <button
          type="button"
          className="mt-6 text-[13px] font-black text-black transition hover:text-[#FFD400]"
        >
          Continue Reading
        </button>
      </div>
    </article>
  );
}

export default function AboutUsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <Header />

      <section className="relative overflow-hidden bg-black px-5 pb-16 pt-12 sm:px-10 sm:pb-20 sm:pt-14 lg:px-16 lg:pb-24 lg:pt-16">
        <GoldDots className="bottom-0 left-0 h-[330px] w-[50%] opacity-65 [mask-image:linear-gradient(to_top,black,transparent)]" />
        <GoldDots className="bottom-0 right-0 h-[330px] w-[50%] opacity-65 [mask-image:linear-gradient(to_top,black,transparent)]" />

        <div className="relative z-10 mx-auto flex max-w-[1600px] flex-col items-center">
          <h1 className="text-center text-[48px] font-black uppercase leading-none tracking-[-0.045em] sm:text-[52px] lg:text-[60px]">
            About <span className="text-[#FFD400]">HyveSports</span>
          </h1>

          <p className="mt-5 max-w-[900px] text-center text-[13px] font-medium leading-[1.3] text-white sm:text-[15px] lg:text-[17px]">
            We&apos;ve hosted over 300 unforgettable events, energizing more than
            500,000 participants through running, dancing, and epic
            celebrations.
          </p>

          <div className="relative z-10 mt-10 w-full max-w-[1120px] overflow-hidden bg-black sm:mt-12 lg:mt-14">
            <div className="aspect-video w-full">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/MtnPatHirRQ"
                title="We are HyveSports PH"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <AboutServicesCarousel />

      <section className="relative overflow-hidden bg-black px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <GoldDots className="bottom-0 left-0 h-[210px] w-[50%] opacity-55 [mask-image:linear-gradient(to_top,black,transparent)]" />
        <GoldDots className="bottom-0 right-0 h-[210px] w-[50%] opacity-55 [mask-image:linear-gradient(to_top,black,transparent)]" />

        <div className="relative z-10 mx-auto max-w-[1450px]">
          <h2 className="text-center text-[40px] font-black uppercase tracking-[-0.035em] sm:text-[56px] lg:text-[62px]">
            Hyvesports News Update
          </h2>

          <div className="mx-auto mt-9 grid max-w-[1350px] gap-9 sm:grid-cols-2 sm:gap-12 lg:mt-14">
            {newsItems.map((item) => (
              <NewsCard
                key={`${item.image}-${item.date}`}
                {...item}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#202020] px-7 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
        <GoldDots className="bottom-[-50px] left-0 h-[270px] w-[52%] opacity-55 [mask-image:linear-gradient(to_top,black,transparent)]" />

        <div className="relative z-10 mx-auto flex max-w-[1450px] flex-col gap-20 lg:gap-28">
          <div className="mx-auto grid w-full max-w-[1250px] items-center gap-8 sm:grid-cols-[1fr_1.05fr] sm:gap-9 lg:gap-12">
            <div className="relative h-[380px] overflow-hidden bg-black sm:h-[430px] lg:h-[470px]">
              <img
                src="/images/hyve1.1.jpg"
                alt="HyveSports team"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="relative border-l-[3px] border-[#FFD400] pl-7">
              <p className="mb-5 flex items-center gap-3 text-[10px] font-black uppercase text-white sm:text-[11px]">
                <span className="h-[3px] w-9 bg-[#FFD400]" />
                Who We Are
              </p>

              <h2 className="text-[48px] font-black uppercase leading-[0.9] tracking-[-0.045em] sm:text-[56px] lg:text-[62px]">
                Built On
                <br />
                <span className="text-[#FFD400]">Passion.</span>
              </h2>

              <p className="mt-7 text-[14px] leading-[1.5] text-white sm:text-[15px]">
                HyveSports is a passionate and innovative company dedicated to
                creating extraordinary sporting events and taking the world of
                sports to the next level.
              </p>

              <p className="mt-5 text-[14px] leading-[1.5] text-white sm:text-[15px]">
                With our expertise as Race Organizer, organizing mass
                participation sporting events and our commitment to promoting
                emerging sports, we have established ourselves as a leading
                force in the Philippines and throughout Asia.
              </p>
            </div>
          </div>

          <div className="mx-auto grid w-full max-w-[1250px] items-center gap-8 sm:grid-cols-[1.05fr_1fr] sm:gap-9 lg:gap-12">
            <div className="relative border-r-[3px] border-[#FFD400] pr-7 text-right">
              <p className="mb-5 flex items-center justify-end gap-3 text-[10px] font-black uppercase text-white sm:text-[11px]">
                Our Mission
                <span className="h-[3px] w-9 bg-[#FFD400]" />
              </p>

              <h2 className="text-[48px] font-black uppercase leading-[0.9] tracking-[-0.045em] sm:text-[56px] lg:text-[62px]">
                Inspiring
                <br />
                <span className="text-[#FFD400]">Through Sport.</span>
              </h2>

              <p className="mt-7 text-[14px] leading-[1.5] text-white sm:text-[15px]">
                At HyveSports, our mission is to inspire individuals,
                communities, and nations through the power of sports. We strive
                to create unforgettable experiences for participants,
                spectators, and partners alike.
              </p>

              <p className="mt-5 text-[14px] leading-[1.5] text-white sm:text-[15px]">
                By pushing boundaries and embracing creativity, we aim to
                elevate the sporting landscape, driving growth and development
                in the industry.
              </p>
            </div>

            <div className="relative h-[380px] overflow-hidden bg-black sm:h-[430px] lg:h-[470px]">
              <img
                src="/images/hyve1.2.jpg"
                alt="HyveSports mission"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}