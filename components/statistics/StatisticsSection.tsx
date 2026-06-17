"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import WavesDivider from "./WavesDivider";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  {
    value: 40,
    suffix: "+",
    title: "Years in Business",
    description:
      "We've been delivering exceptional consulting & engineering work for over 40 years",
  },
  {
    value: 3000,
    suffix: "+",
    title: "Projects Completed",
    description:
      "Our team has completed more than 3,000 projects to date and we continue to increase our experience",
  },
  {
    value: 150,
    suffix: "+",
    title: "Active Projects",
    description:
      "We currently have over 150 active projects that we manage and maintain",
  },
] as const;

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

export default function StatisticsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const imageWrap = imageWrapRef.current;
    const image = imageRef.current;
    const content = contentRef.current;

    if (!section || !imageWrap || !image || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        image,
        { yPercent: -12 },
        {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        content,
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            end: "bottom 25%",
            toggleActions: "play reverse play reverse",
          },
        },
      );

      numberRefs.current.forEach((el, index) => {
        if (!el) return;

        const target = stats[index].value;
        const counter = { value: 0 };

        gsap.to(counter, {
          value: target,
          duration: 2,
          ease: "power2.out",
          snap: { value: 1 },
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(counter.value));
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-hidden"
      aria-label="Statistics"
    >
      <div className="relative min-h-[800px] overflow-visible sm:min-h-[900px] lg:min-h-[95vh]">
        <div ref={imageWrapRef} className="absolute inset-0 overflow-hidden">
          <img
            ref={imageRef}
            src="/environment.png"
            alt=""
            className="absolute left-0 top-[-10%] h-[120%] w-full object-cover will-change-transform"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30" />
        </div>

        <div
          ref={contentRef}
          className="relative z-10 mx-auto flex min-h-[inherit] max-w-[1400px] flex-col justify-between px-6 py-16 pb-28 opacity-0 sm:px-10 sm:py-20 sm:pb-32 lg:px-14 lg:py-24 lg:pb-36"
        >
        <div>
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-white/60" aria-hidden />
            <p className="text-[11px] font-semibold tracking-[0.22em] text-white/70 uppercase">
              Statistics
            </p>
          </div>

          <h2 className="max-w-3xl text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.1] tracking-tight text-white uppercase">
            Luhdorff &amp; Scalmanini In Numbers
          </h2>
        </div>

        <div className="my-12 grid gap-12 sm:grid-cols-3 sm:gap-8 lg:my-16 lg:gap-12">
          {stats.map((stat, index) => (
            <div key={stat.title} className="text-white">
              <p className="mb-4 flex items-baseline gap-1 font-bold leading-none">
                <span
                  ref={(el) => {
                    numberRefs.current[index] = el;
                  }}
                  className="text-[clamp(3rem,7vw,5rem)] tracking-tight"
                >
                  0
                </span>
                <span className="text-[clamp(2rem,5vw,3.5rem)] tracking-tight">
                  {stat.suffix}
                </span>
              </p>
              <h3 className="mb-4 text-lg font-bold tracking-wide uppercase sm:text-xl">
                {stat.title}
              </h3>
              <p className="max-w-xs text-[15px] leading-relaxed text-white/85">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-wide text-white transition-opacity hover:opacity-80"
          >
            Explore Projects
            <span className="transition-transform group-hover:translate-x-0.5">
              <ArrowIcon />
            </span>
          </a>
        </div>
        </div>

        {/* Overlaps stats background so transparent wave area shows the photo, not page bg */}
        <div className="statistics-waves pointer-events-none absolute right-0 bottom-0 left-0 z-30">
          <WavesDivider className="statistics-waves-img" />
        </div>
      </div>
    </section>
  );
}
