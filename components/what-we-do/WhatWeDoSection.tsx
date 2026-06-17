"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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

export default function WhatWeDoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    const imageWrap = imageWrapRef.current;
    const image = imageRef.current;

    if (!section || !text || !imageWrap || !image) return;

    const ctx = gsap.context(() => {
      gsap.from(text, {
        opacity: 0,
        x: -72,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(imageWrap, {
        opacity: 0,
        x: 72,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          toggleActions: "play none none none",
        },
      });

      gsap.fromTo(
        image,
        { yPercent: -12 },
        {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: imageWrap,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f0f0f0] py-16 md:py-24 lg:py-32"
    >
      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="relative lg:min-h-[560px] xl:min-h-[620px]">
          {/* Parallax image — right side */}
          <div
            ref={imageWrapRef}
            className="relative h-[320px] w-full overflow-hidden sm:h-[400px] lg:absolute lg:right-0 lg:top-0 lg:h-full lg:w-[62%] xl:w-[58%]"
          >
            <img
              ref={imageRef}
              src="/what-we-do.jpg"
              alt="Hand holding sand and pebbles over textured ground"
              className="absolute left-0 top-[-10%] h-[120%] w-full object-cover will-change-transform"
            />
          </div>

          {/* Text card — overlaps image on desktop */}
          <div
            ref={textRef}
            className="relative z-10 mt-8 bg-white px-8 py-10 shadow-[0_8px_40px_rgba(0,0,0,0.06)] sm:px-10 sm:py-12 lg:absolute lg:left-0 lg:top-1/2 lg:mt-0 lg:w-[58%] lg:-translate-y-1/2 lg:px-14 lg:py-16 xl:w-[52%]"
          >
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-[#9a9a9a]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7a7a7a] uppercase">
                What We Do
              </p>
            </div>

            <h2 className="mb-8 text-[clamp(1.5rem,3.2vw,2.35rem)] font-bold leading-[1.15] tracking-tight text-[#1c2d4a] uppercase">
              Integrating Groundwater,
              <br />
              Science &amp; Engineering
            </h2>

            <div className="space-y-5 text-[15px] leading-relaxed text-[#5a5a5a] md:text-base">
              <p>
                Our engineers, geologists, hydrogeologists, and hydrologists
                work together to develop effective solutions and value for your
                project.
              </p>
              <p>
                Our work integrates scientific methods and sound engineering
                principles to solve difficult and complex problems, often
                involving highly contentious issues and diverse stakeholder
                interests.
              </p>
            </div>

            <a
              href="#services"
              className="group mt-10 inline-flex items-center gap-2.5 text-sm font-semibold tracking-wide text-[#3d6b9e] transition-colors hover:text-[#2a5080]"
            >
              Explore Services
              <span className="transition-transform group-hover:translate-x-0.5">
                <ArrowIcon />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
