"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "./services-data";

gsap.registerPlugin(ScrollTrigger);

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden
    >
      <path
        d="M5 2L10 7L5 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const selectService = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectService(index);
      }
    },
    [selectService],
  );

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const grid = gridRef.current;
    if (!section || !image || !grid) return;

    const gridItems = grid.querySelectorAll(".service-grid-header, .service-tab");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        image,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        },
      );

      gsap.fromTo(
        gridItems,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[640px] flex-col overflow-hidden bg-[#232b37] lg:min-h-[80vh] lg:flex-row"
      aria-label="Services"
    >
      {/* Full-bleed background images — span entire section */}
      <div
        ref={imageRef}
        className="pointer-events-none absolute inset-0"
        aria-hidden
      >
        {services.map((service, index) => (
          <div
            key={`bg-${service.id}`}
            className={`service-bg-item ${index === activeIndex ? "is-active" : ""}`}
          >
            <img
              src={service.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover brightness-[0.55]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
          </div>
        ))}
      </div>

      {/* Left column — text overlays */}
      <div className="relative z-10 order-2 flex min-h-[420px] w-full flex-col justify-end sm:min-h-[480px] lg:order-1 lg:min-h-[80vh] lg:w-[62%] xl:w-[65%]">
        {services.map((service, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={service.id}
              id={service.id}
              role="tabpanel"
              aria-labelledby={`tab-${service.id}`}
              aria-hidden={!isActive}
              className={`service-text-panel ${isActive ? "is-active" : ""}`}
            >
              <div className="service-text-content px-8 py-10 sm:px-12 sm:py-14 lg:px-14 lg:py-16">
                <h3 className="max-w-2xl text-[clamp(1.35rem,2.8vw,2rem)] font-bold uppercase leading-tight tracking-tight text-white">
                  {service.heading}
                </h3>
                <span
                  className="mt-5 mb-6 block h-px w-12 bg-white/80"
                  aria-hidden
                />
                <p className="max-w-xl text-[15px] leading-relaxed text-white/90 md:text-base">
                  {service.description}
                </p>
                <a
                  href="#"
                  className="group mt-8 inline-flex items-center gap-2.5 text-sm font-semibold tracking-wide text-white transition-opacity hover:opacity-80"
                >
                  Explore Service
                  <span className="transition-transform group-hover:translate-x-0.5">
                    <ArrowIcon />
                  </span>
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right column — tab navigation over full-bleed image */}
      <div
        ref={gridRef}
        className="relative z-10 order-1 flex w-full flex-col lg:order-2 lg:min-h-[80vh] lg:w-[38%] xl:w-[35%]"
      >
        <div className="service-grid-header relative z-10 bg-white px-8 py-10 sm:px-10 lg:px-12 lg:py-14 xl:px-16">
          <div className="mb-8 flex items-center gap-4 lg:mb-10">
            <span className="h-px w-10 bg-[#9a9a9a]" aria-hidden />
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7a7a7a] uppercase">
              Our Capabilities
            </p>
          </div>

          <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-bold tracking-tight text-[#1c2d4a] uppercase">
            Services
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Service categories"
          className="relative flex flex-1 flex-col"
        >
          {services.map((service, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={service.id}
                id={`tab-${service.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={service.id}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectService(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={`service-tab w-full px-8 py-5 text-left sm:px-10 sm:py-6 lg:px-12 lg:py-8 xl:px-16 ${
                  isActive ? "is-active" : ""
                }`}
              >
                <span className="service-tab-inner block">
                  <span
                    className={`service-tab-number mb-2 block text-[12px] font-medium tracking-[0.12em] transition-colors duration-300 ${
                      isActive ? "text-white/60" : "text-[#80888f]"
                    }`}
                  >
                    {service.number}
                  </span>
                  <span
                    className={`block text-[clamp(0.95rem,1.6vw,1.05rem)] font-bold leading-snug tracking-wide transition-colors duration-300 ${
                      isActive ? "text-white" : "text-[#232b37]"
                    }`}
                  >
                    {service.title}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
