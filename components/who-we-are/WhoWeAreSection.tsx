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

export default function WhoWeAreSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content,
        { autoAlpha: 0, x: -72 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 1.1,
          ease: "power3.out",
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
      className="relative flex min-h-[640px] items-center overflow-hidden sm:min-h-[720px] lg:min-h-[80vh]"
      aria-label="Who we are"
    >
      <div className="absolute inset-0">
        <img
          src="/trees&leaves.png"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-white/90" aria-hidden />
      </div>

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-6 py-20 text-center sm:px-10 sm:py-24 lg:px-14"
      >
        <div className="mb-8 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-[#9a9a9a]" aria-hidden />
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7a7a7a] uppercase">
            Who We Are
          </p>
          <span className="h-px w-10 bg-[#9a9a9a]" aria-hidden />
        </div>

        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-[1.15] tracking-tight text-[#1c2d4a] uppercase">
          We Are Leaders in Groundwater Consulting and Engineering
        </h2>

        <h3 className="mt-6 text-[clamp(0.9rem,1.6vw,1.05rem)] font-bold tracking-[0.12em] text-[#3d6b9e] uppercase">
          Our Work Demonstrates Our Commitment to Quality and Performance
        </h3>

        <div className="mt-10 space-y-6 text-[15px] leading-relaxed text-[#4a4a4a] md:text-base">
          <p>
            Luhdorff &amp; Scalmanini Consulting Engineers (LSCE) was founded
            in 1980 in acknowledgement of California&apos;s increasing reliance
            on groundwater resources and with an understanding of the unique
            skills required to meet the needs of water resource managers and
            water users.
          </p>
          <p>
            Now in our fifth decade, we continue that approach with a commitment
            to professionalism, lasting relationships, and leadership among
            groundwater professionals in California.
          </p>
        </div>

        <a
          href="#company"
          className="group mt-10 inline-flex items-center gap-2.5 text-sm font-semibold tracking-wide text-[#3d6b9e] transition-colors hover:text-[#2a5080]"
        >
          Our Company
          <span className="transition-transform group-hover:translate-x-0.5">
            <ArrowIcon />
          </span>
        </a>
      </div>
    </section>
  );
}
