"use client";

import { useLayoutEffect } from "react";
import HeroCanvas from "@/components/HeroCanvas";
import MenuPanel from "@/components/MenuPanel";
import SmoothScroll from "@/components/SmoothScroll";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export default function Home() {
  const prefersReducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    registerGsap();

    if (prefersReducedMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((block) => {
        const lines = block.querySelectorAll<HTMLElement>(".reveal-line");
        if (!lines.length) {
          return;
        }
        gsap.fromTo(
          lines,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: block,
              start: "top bottom-=120",
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <MenuPanel />
        <HeroCanvas />

        <section className="relative mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-24">
          <div
            data-reveal
            className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl"
          >
            <span className="reveal-line block">Calm interfaces.</span>
            <span className="reveal-line block">Editorial pacing.</span>
            <span className="reveal-line block">Motion with intention.</span>
          </div>

          <p className="max-w-2xl text-base text-[var(--muted)] md:text-lg">
            We pair tight strategy with tactile motion systems to help founders
            tell a sharper story. Hover the
            {" "}
            <span className="text-gradient-hover">highlighted</span>
            {" "}
            words and explore the work through the floating atlas above.
          </p>

          <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
            {["Work", "Services", "Pricing", "Approach"].map((item) => (
              <button key={item} type="button" className="link-underline">
                {item}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              className="rounded-full border border-black/10 px-6 py-3 text-xs uppercase tracking-[0.3em] transition hover:-translate-y-0.5 hover:bg-black hover:text-white"
            >
              Book a Call
            </button>
            <button
              type="button"
              className="rounded-full border border-black/10 px-6 py-3 text-xs uppercase tracking-[0.3em] transition hover:-translate-y-0.5 hover:bg-black hover:text-white"
            >
              View Work
            </button>
          </div>
        </section>
      </div>
    </SmoothScroll>
  );
}
