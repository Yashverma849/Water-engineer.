"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { heroSlides, SLIDE_DURATION_MS } from "./hero-slides";

const HeroWebGLSlider = dynamic(() => import("./HeroWebGLSlider"), {
  ssr: false,
});

const HERO_IMAGES = heroSlides.map((slide) => slide.image);

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="10"
      height="6"
      viewBox="0 0 10 6"
      fill="none"
      aria-hidden
    >
      <path
        d="M1 1L5 5L9 1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12.5 12.5L16 16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden
    >
      {direction === "left" ? (
        <path
          d="M9 2L4 7L9 12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M5 2L10 7L5 12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

function LogoMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <path
        d="M14 2L24 8V20L14 26L4 20V8L14 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M14 8V20M10 12H18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [targetIndex, setTargetIndex] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [contentKey, setContentKey] = useState(0);
  const [contentVisible, setContentVisible] = useState(true);

  const isTransitioningRef = useRef(false);
  const targetIndexRef = useRef<number | null>(null);
  targetIndexRef.current = targetIndex;

  const slideCount = heroSlides.length;
  const currentSlide = heroSlides[activeIndex];

  const startTransition = useCallback(
    (nextIndex: number) => {
      if (isTransitioningRef.current) return;

      const normalized =
        ((nextIndex % slideCount) + slideCount) % slideCount;
      if (normalized === activeIndex) return;

      isTransitioningRef.current = true;
      setContentVisible(false);
      setProgress(0);
      setTargetIndex(normalized);
    },
    [activeIndex, slideCount],
  );

  const goNext = useCallback(
    () => startTransition(activeIndex + 1),
    [activeIndex, startTransition],
  );

  const goPrev = useCallback(
    () => startTransition(activeIndex - 1),
    [activeIndex, startTransition],
  );

  const handleTransitionEnd = useCallback(() => {
    const next = targetIndexRef.current;
    if (next === null) return;

    setActiveIndex(next);
    setContentKey((key) => key + 1);
    setTargetIndex(null);
    isTransitioningRef.current = false;
    setContentVisible(true);
  }, []);

  useEffect(() => {
    if (isPaused || targetIndex !== null) return;

    const tick = 50;
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (tick / SLIDE_DURATION_MS) * 100;
        if (next >= 100) {
          startTransition(activeIndex + 1);
          return 0;
        }
        return next;
      });
    }, tick);

    return () => clearInterval(interval);
  }, [activeIndex, isPaused, startTransition, targetIndex]);

  return (
    <section
      className="relative grid h-screen min-h-[600px] w-full grid-rows-[auto_1fr_auto] overflow-hidden text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background slides — all images stay mounted and painted */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <HeroWebGLSlider
          images={HERO_IMAGES}
          activeIndex={activeIndex}
          targetIndex={targetIndex}
          onTransitionEnd={handleTransitionEnd}
        />
      </div>

      {/* Overlays */}
      <div className="pointer-events-none absolute inset-0 z-[2] bg-black/25" />
      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-black/55 via-black/20 to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/70 via-transparent to-black/30" />

      {/* Navbar */}
      <header className="relative z-20 flex items-center justify-between px-6 py-5 md:px-10 lg:px-14">
        <a href="#" className="flex items-center gap-3">
          <LogoMark />
          <span className="hidden max-w-[200px] text-[11px] font-medium leading-tight tracking-wide sm:block lg:max-w-none lg:text-xs">
            Luhdorff &amp; Scalmanini
            <br />
            Consulting Engineers
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium lg:flex">
          <button type="button" className="flex items-center gap-1.5 hover:opacity-80">
            Services
            <ChevronDownIcon />
          </button>
          <a href="#" className="hover:opacity-80">
            Projects
          </a>
          <button type="button" className="flex items-center gap-1.5 hover:opacity-80">
            Our Company
            <ChevronDownIcon />
          </button>
        </nav>

        <div className="flex items-center gap-4 md:gap-6">
          <button
            type="button"
            className="hidden opacity-90 transition-opacity hover:opacity-100 sm:block"
            aria-label="Search"
          >
            <SearchIcon />
          </button>
          <a
            href="tel:5306610109"
            className="hidden text-sm font-medium tracking-wide md:block"
          >
            (530) 661-0109
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/80 px-4 py-2 text-xs font-medium tracking-wide transition-colors hover:bg-white hover:text-black md:px-5 md:text-sm"
          >
            Contact Us
          </a>
        </div>
      </header>

      {/* Headline */}
      <div className="relative z-10 flex items-center px-6 md:px-10 lg:px-14">
        {contentVisible && (
          <h1
            key={contentKey}
            className="hero-headline-enter max-w-4xl text-[clamp(2rem,6vw,4.5rem)] font-bold uppercase leading-[1.05] tracking-tight"
          >
            {currentSlide.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
        )}
      </div>

      {/* Bottom bar */}
      <div className="relative z-20 border-t border-white/15 bg-black/20 backdrop-blur-sm">
        {contentVisible && (
          <div
            key={contentKey}
            className="flex flex-col gap-6 px-6 py-5 md:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-14 lg:py-6"
          >
            <div className="grid flex-1 gap-5 sm:grid-cols-3 sm:gap-8">
              <div className="hero-detail-enter hero-detail-enter-1">
                <p className="mb-1 text-[10px] font-semibold tracking-[0.2em] text-white/60">
                  CLIENT
                </p>
                <p className="text-sm leading-snug text-white/95 md:text-[15px]">
                  {currentSlide.client}
                </p>
              </div>
              <div className="hero-detail-enter hero-detail-enter-2">
                <p className="mb-1 text-[10px] font-semibold tracking-[0.2em] text-white/60">
                  SERVICE
                </p>
                <p className="text-sm leading-snug text-white/95 md:text-[15px]">
                  {currentSlide.service}
                </p>
              </div>
              <div className="hero-detail-enter hero-detail-enter-3">
                <p className="mb-1 text-[10px] font-semibold tracking-[0.2em] text-white/60">
                  LOCATION
                </p>
                <p className="text-sm leading-snug text-white/95 md:text-[15px]">
                  {currentSlide.location}
                </p>
              </div>
            </div>

            <a
              href="#"
              className="hero-detail-enter hero-detail-enter-4 group flex shrink-0 items-center gap-3 self-start text-sm font-medium tracking-wide lg:self-auto"
            >
              Explore Project
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/50 transition-colors group-hover:bg-white group-hover:text-black">
                <ArrowIcon direction="right" />
              </span>
            </a>
          </div>
        )}

        {/* Slider controls */}
        <div className="flex items-center justify-between px-6 pb-5 md:px-10 lg:px-14">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              disabled={targetIndex !== null}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 transition-colors hover:bg-white hover:text-black disabled:opacity-50"
              aria-label="Previous slide"
            >
              <ArrowIcon direction="left" />
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={targetIndex !== null}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 transition-colors hover:bg-white hover:text-black disabled:opacity-50"
              aria-label="Next slide"
            >
              <ArrowIcon direction="right" />
            </button>
          </div>

          <div className="mx-6 hidden h-px max-w-md flex-1 bg-white/20 sm:block">
            <div
              className="h-full bg-white transition-[width] duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="hidden items-center gap-2 text-[10px] font-medium tracking-[0.25em] text-white/70 sm:flex sm:flex-col">
            <span>Scroll</span>
            <ChevronDownIcon />
          </div>
        </div>
      </div>
    </section>
  );
}
