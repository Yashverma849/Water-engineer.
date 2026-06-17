"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FooterWave from "@/components/footer/FooterWave";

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

type PartnerCardProps = {
  label: string;
  title: string;
  linkText: string;
  href: string;
  className?: string;
};

function PartnerCard({ label, title, linkText, href, className }: PartnerCardProps) {
  return (
    <article
      className={`bg-white px-8 py-10 shadow-[0_10px_45px_rgba(0,0,0,0.08)] sm:px-10 sm:py-12 ${className ?? ""}`}
    >
      <div className="mb-6 flex items-center gap-4">
        <span className="h-px w-10 shrink-0 bg-[#9a9a9a]" aria-hidden />
        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7a7a7a] uppercase">
          {label}
        </p>
      </div>

      <h2 className="text-[clamp(1.4rem,2.8vw,2.1rem)] font-bold leading-[1.12] tracking-tight text-[#1c2d4a] uppercase">
        {title}
      </h2>

      <a
        href={href}
        className="group mt-8 inline-flex items-center gap-2.5 text-sm font-semibold tracking-wide text-[#3d6b9e] transition-colors hover:text-[#2a5080]"
      >
        <span className="transition-transform group-hover:translate-x-0.5">
          <ArrowIcon />
        </span>
        {linkText}
      </a>
    </article>
  );
}

export default function PartnerSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const cardOneRef = useRef<HTMLDivElement>(null);
  const cardTwoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const cardOne = cardOneRef.current;
    const cardTwo = cardTwoRef.current;

    if (!section || !image || !cardOne || !cardTwo) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        image,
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

      gsap.fromTo(
        [cardOne, cardTwo],
        { autoAlpha: 0, x: 72 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.15,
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
      className="relative overflow-x-hidden bg-[#f4f4f4] py-16 sm:py-20 lg:py-28"
      aria-label="Partner and career"
    >
      <div className="relative mx-auto max-w-[1400px] overflow-visible px-6 pb-24 sm:pb-28 lg:px-14 lg:pb-32">
        <div className="relative lg:min-h-[560px]">
          <div ref={imageRef} className="relative z-0 w-full lg:w-[58%]">
            <div className="relative h-[320px] overflow-hidden sm:h-[400px] lg:h-[540px]">
              <img
                src="/hero 3.png"
                alt="Engineering project in the field"
                className="h-full w-full object-cover"
              />
              <p
                className="pointer-events-none absolute bottom-16 left-6 origin-bottom-left -rotate-90 text-[clamp(2rem,4.5vw,3.25rem)] font-bold tracking-[0.14em] whitespace-nowrap text-white/25 uppercase select-none sm:bottom-20 sm:left-8"
                aria-hidden
              >
                Partner With Us
              </p>
            </div>
          </div>

          <div
            ref={cardOneRef}
            className="relative z-10 mt-10 w-full lg:absolute lg:top-0 lg:left-[44%] lg:mt-0 lg:w-[min(440px,46vw)]"
          >
            <PartnerCard
              label="Partner With Us"
              title="Start Your Project"
              linkText="Contact Us"
              href="#contact"
            />
          </div>

          <div
            ref={cardTwoRef}
            className="relative z-10 mt-8 w-full lg:absolute lg:top-[52%] lg:left-[calc(44%+4.5rem)] lg:mt-0 lg:w-[min(440px,46vw)]"
          >
            <PartnerCard
              label="Grow With Us"
              title="Design Your Career"
              linkText="Find a Position"
              href="#careers"
            />
          </div>
        </div>
      </div>

      <div className="footer-waves pointer-events-none absolute right-0 bottom-0 left-0 z-30">
        <FooterWave className="footer-waves-img" />
      </div>
    </section>
  );
}
