"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  image: string;
};

type ProjectViewerProps = {
  projects: Project[];
  activeIndex: number | null;
  activeElement: HTMLElement | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
};

export default function ProjectViewer({
  projects,
  activeIndex,
  activeElement,
  onClose,
  onNext,
  onPrev,
}: ProjectViewerProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const circleRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (activeIndex === null) {
      return undefined;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) {
      return undefined;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, onClose]);

  useLayoutEffect(() => {
    if (activeIndex === null) {
      return undefined;
    }

    registerGsap();

    const overlay = overlayRef.current;
    const circle = circleRef.current;
    if (!overlay || !circle) {
      return undefined;
    }

    gsap.set(overlay, { opacity: 1 });

    if (prefersReducedMotion) {
      return undefined;
    }

    const tl = gsap.timeline();
    tl.fromTo(
      overlay,
      { opacity: 0 },
      { opacity: 1, duration: 0.4, ease: "power2.out" }
    );

    const targetRect = circle.getBoundingClientRect();
    if (activeElement) {
      const sourceRect = activeElement.getBoundingClientRect();
      const sourceCenterX = sourceRect.left + sourceRect.width / 2;
      const sourceCenterY = sourceRect.top + sourceRect.height / 2;
      const targetCenterX = targetRect.left + targetRect.width / 2;
      const targetCenterY = targetRect.top + targetRect.height / 2;
      const scale = sourceRect.width / targetRect.width;

      tl.fromTo(
        circle,
        {
          x: sourceCenterX - targetCenterX,
          y: sourceCenterY - targetCenterY,
          scale,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: "power3.out",
        },
        0
      );
    } else {
      tl.fromTo(
        circle,
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: "power3.out" },
        0
      );
    }

    if (textRef.current) {
      tl.fromTo(
        textRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
        0.2
      );
    }

    return () => {
      tl.kill();
    };
  }, [activeIndex, activeElement, prefersReducedMotion]);

  if (activeIndex === null) {
    return null;
  }

  const project = projects[activeIndex];

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Project viewer"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-6 top-6 rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-white/10"
      >
        Close
      </button>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onPrev();
        }}
        className="absolute left-6 top-1/2 -translate-y-1/2 rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-white/10"
      >
        Prev
      </button>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
        className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-white/10"
      >
        Next
      </button>
      <div
        className="relative flex items-center justify-center"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          key={project.id}
          ref={circleRef}
          className="relative flex h-[62vmin] w-[62vmin] max-h-[560px] max-w-[560px] items-end justify-start overflow-hidden rounded-full p-10 shadow-2xl transform-gpu"
        >
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 768px) 70vmin, 560px"
            className="object-cover"
          />
          <div
            className="absolute inset-0 rounded-full bg-gradient-to-t from-black/70 via-black/10 to-transparent"
            aria-hidden="true"
          />
          <div ref={textRef} className="relative z-10 text-white">
            <p className="text-xs uppercase tracking-[0.3em] text-white/70">
              {project.category} / {project.year}
            </p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-white/70">{project.subtitle}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
