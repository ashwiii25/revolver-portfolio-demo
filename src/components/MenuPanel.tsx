"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const primaryItems = [
  "Work",
  "Services",
  "Pricing",
  "Approach",
  "Book a Call",
];

const secondaryItems = [
  "Writing",
  "Twitter/X",
  "LinkedIn",
  "Terms of Service",
];

export default function MenuPanel() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<HTMLButtonElement[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : previousOverflow;
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  useLayoutEffect(() => {
    registerGsap();

    const panel = panelRef.current;
    if (!panel) {
      return undefined;
    }

    gsap.set(panel, { xPercent: open ? 0 : 100 });

    if (prefersReducedMotion) {
      panel.style.transform = open ? "translateX(0%)" : "translateX(100%)";
      return undefined;
    }

    const items = itemRefs.current.filter(Boolean);
    const tl = gsap.timeline();

    if (open) {
      tl.to(panel, {
        xPercent: 0,
        duration: 0.6,
        ease: "power4.out",
      });

      if (items.length) {
        tl.fromTo(
          items,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power3.out",
            stagger: 0.1,
          },
          0.15
        );
      }
    } else {
      if (items.length) {
        tl.to(
          items,
          {
            opacity: 0,
            y: 8,
            duration: 0.2,
            ease: "power2.in",
          },
          0
        );
      }
      tl.to(
        panel,
        {
          xPercent: 100,
          duration: 0.5,
          ease: "power3.inOut",
        },
        0
      );
    }

    return () => {
      tl.kill();
    };
  }, [open, prefersReducedMotion]);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="menu-panel"
        onClick={() => setOpen((prev) => !prev)}
        className="fixed right-6 top-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white/80 backdrop-blur transition hover:scale-[1.04]"
      >
        <span className="grid grid-cols-3 gap-1">
          {Array.from({ length: 9 }).map((_, index) => (
            <span
              key={`dot-${index}`}
              className="h-1.5 w-1.5 rounded-full bg-black"
            />
          ))}
        </span>
      </button>
      <div
        id="menu-panel"
        ref={panelRef}
        style={{ pointerEvents: open ? "auto" : "none" }}
        className="fixed right-0 top-0 z-30 flex h-full w-full max-w-[420px] translate-x-full flex-col justify-between rounded-l-2xl bg-[var(--panel)] px-10 py-12 text-[var(--panelText)] shadow-2xl"
      >
        <div className="space-y-6">
          {primaryItems.map((item, index) => (
            <button
              key={item}
              type="button"
              ref={(element) => {
                if (element) {
                  itemRefs.current[index] = element;
                }
              }}
              className="text-left text-2xl font-semibold tracking-tight text-white transition hover:opacity-80"
            >
              {item}
            </button>
          ))}
        </div>
        <div className="space-y-3 text-sm uppercase tracking-[0.22em] text-white/70">
          {secondaryItems.map((item, index) => (
            <button
              key={item}
              type="button"
              ref={(element) => {
                if (element) {
                  itemRefs.current[primaryItems.length + index] = element;
                }
              }}
              className="block text-left transition hover:text-white"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
