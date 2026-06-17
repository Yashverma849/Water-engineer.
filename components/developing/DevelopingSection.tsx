"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WORD = "DEVELOPING";
const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const wordStyle =
  "whitespace-nowrap text-[clamp(3.5rem,11vw,8.5rem)] font-bold uppercase leading-none tracking-tight";

export default function DevelopingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const watermarkTopRef = useRef<HTMLDivElement>(null);
  const watermarkBottomRef = useRef<HTMLDivElement>(null);
  const darkLetterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const lightLetterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const watermarkTop = watermarkTopRef.current;
    const watermarkBottom = watermarkBottomRef.current;
    if (!section || !watermarkTop || !watermarkBottom) return;

    const setLetter = (index: number, char: string) => {
      darkLetterRefs.current[index]!.textContent = char;
      lightLetterRefs.current[index]!.textContent = char;
    };

    const ctx = gsap.context(() => {
      [watermarkTop, watermarkBottom].forEach((el, index) => {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.82 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.2,
            delay: index * 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              end: "bottom 25%",
              toggleActions: "play reverse play reverse",
            },
          },
        );
      });

      WORD.split("").forEach((target, index) => {
        const state = { progress: 0 };

        gsap.to(state, {
          progress: 1,
          duration: 1.4,
          delay: index * 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
          onUpdate: () => {
            const p = state.progress;

            if (p < 0.82) {
              const tick = Math.floor(p * 28) + index;
              setLetter(index, CHARSET[tick % CHARSET.length]);
            } else {
              setLetter(index, target);
            }
          },
          onComplete: () => {
            setLetter(index, target);
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const renderLetters = (
    refs: React.MutableRefObject<(HTMLSpanElement | null)[]>,
    className: string,
    initial: string,
  ) => (
    <h2 className={`${wordStyle} ${className}`} aria-hidden={className.includes("text-white")}>
      {WORD.split("").map((_, index) => (
        <span
          key={`${className}-${index}`}
          ref={(el) => {
            refs.current[index] = el;
          }}
          className="inline-block min-w-[0.55em] text-center"
        >
          {initial}
        </span>
      ))}
    </h2>
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
      aria-label="We are always developing"
    >
      <div
        className="pointer-events-none absolute inset-0 select-none"
        aria-hidden
      >
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2">
          <div ref={watermarkTopRef} className="opacity-0">
            <p className="text-[clamp(4rem,18vw,13rem)] font-bold uppercase leading-none tracking-tight text-[#ececec]">
              {WORD}
            </p>
          </div>
        </div>
        <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2">
          <div ref={watermarkBottomRef} className="opacity-0">
            <p className="text-[clamp(4rem,18vw,13rem)] font-bold uppercase leading-none tracking-tight text-[#ececec]">
              {WORD}
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-20 mb-10 flex flex-col items-center gap-3 sm:mb-14">
        <span className="h-px w-10 bg-[#9a9a9a]" />
        <p className="text-[10px] font-semibold tracking-[0.22em] text-[#7a7a7a] uppercase sm:text-[11px]">
          We Are Always
        </p>
      </div>

      <div className="relative z-10 flex min-h-[340px] items-center justify-center sm:min-h-[420px] lg:min-h-[480px]">
        <div className="relative z-0 h-[min(52vw,420px)] w-[min(38vw,300px)] sm:h-[420px] sm:w-[300px]">
          <img
            src="/Hero2.png"
            alt="Field operations and groundwater engineering"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="flex w-full justify-center" aria-hidden>
            {renderLetters(darkLetterRefs, "text-[#1a1a1a]", "A")}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative h-[min(52vw,420px)] w-[min(38vw,300px)] overflow-hidden sm:h-[420px] sm:w-[300px]">
            <div className="absolute top-1/2 left-1/2 flex w-screen -translate-x-1/2 -translate-y-1/2 justify-center">
              {renderLetters(lightLetterRefs, "text-white", "A")}
            </div>
          </div>
        </div>

        <h2 className="sr-only">{WORD}</h2>
      </div>
    </section>
  );
}
