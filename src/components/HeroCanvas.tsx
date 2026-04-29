"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import FloatingCircle from "./FloatingCircle";
import ProjectViewer, { type Project } from "./ProjectViewer";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type CircleLayout = {
  id: string;
  size: "sm" | "md" | "lg";
  style: CSSProperties;
  depth: number;
  projectId: string;
};

const projects: Project[] = [
  {
    id: "resonant",
    title: "Resonant",
    subtitle: "Audio-first brand systems",
    category: "Brand Identity",
    year: "2025",
    image: "/images/resonant.svg",
  },
  {
    id: "superintelligent",
    title: "Superintelligent",
    subtitle: "AI product narrative",
    category: "AI Product",
    year: "2024",
    image: "/images/superintelligent.svg",
  },
  {
    id: "signal",
    title: "Signal",
    subtitle: "Scaling SaaS in calm tones",
    category: "SaaS Growth",
    year: "2023",
    image: "/images/signal.svg",
  },
  {
    id: "lumen",
    title: "Lumen",
    subtitle: "Hardware meets softness",
    category: "Hardware",
    year: "2024",
    image: "/images/lumen.svg",
  },
  {
    id: "atlas",
    title: "Atlas",
    subtitle: "Enterprise motion design",
    category: "Enterprise",
    year: "2025",
    image: "/images/atlas.svg",
  },
  {
    id: "relay",
    title: "Relay",
    subtitle: "Product-led storytelling",
    category: "Product Story",
    year: "2023",
    image: "/images/relay.svg",
  },
  {
    id: "prism",
    title: "Prism",
    subtitle: "Editorial product direction",
    category: "Editorial",
    year: "2022",
    image: "/images/prism.svg",
  },
  {
    id: "kinetic",
    title: "Kinetic",
    subtitle: "Launch velocity systems",
    category: "Launch",
    year: "2025",
    image: "/images/kinetic.svg",
  },
];

const circleLayouts: CircleLayout[] = [
  {
    id: "circle-1",
    size: "lg",
    style: { top: "8%", left: "8%" },
    depth: 0.9,
    projectId: "resonant",
  },
  {
    id: "circle-2",
    size: "md",
    style: { top: "14%", right: "14%" },
    depth: 0.6,
    projectId: "superintelligent",
  },
  {
    id: "circle-3",
    size: "sm",
    style: { top: "38%", left: "14%" },
    depth: 0.4,
    projectId: "signal",
  },
  {
    id: "circle-4",
    size: "md",
    style: { top: "46%", right: "18%" },
    depth: 0.7,
    projectId: "lumen",
  },
  {
    id: "circle-5",
    size: "lg",
    style: { bottom: "10%", left: "18%" },
    depth: 0.85,
    projectId: "atlas",
  },
  {
    id: "circle-6",
    size: "sm",
    style: { bottom: "18%", right: "20%" },
    depth: 0.5,
    projectId: "relay",
  },
  {
    id: "circle-7",
    size: "md",
    style: { top: "24%", left: "48%" },
    depth: 0.65,
    projectId: "prism",
  },
  {
    id: "circle-8",
    size: "sm",
    style: { bottom: "28%", left: "52%" },
    depth: 0.35,
    projectId: "kinetic",
  },
];

export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const circleRefs = useRef<HTMLButtonElement[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeElement, setActiveElement] = useState<HTMLElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  const circles = useMemo(() => {
    if (isMobile) {
      return circleLayouts.slice(0, 6);
    }
    return circleLayouts;
  }, [isMobile]);

  useLayoutEffect(() => {
    registerGsap();
    const container = containerRef.current;
    if (!container) {
      return undefined;
    }

    if (prefersReducedMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      circleRefs.current.forEach((circle, index) => {
        if (!circle) {
          return;
        }
        const drift = gsap.utils.random(-18, 18);
        const rotation = gsap.utils.random(-6, 6);
        const duration = gsap.utils.random(6, 12);
        gsap.to(circle, {
          y: drift,
          rotation,
          duration,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.2,
        });
      });

      circleRefs.current.forEach((circle) => {
        if (!circle) {
          return;
        }
        const depth = Number(circle.dataset.depth ?? 0.5);
        gsap.to(circle, {
          yPercent: depth * 24,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom-=120",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      if (textRef.current) {
        gsap.fromTo(
          textRef.current,
          { opacity: 0, y: 20, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out" }
        );

        gsap.to(textRef.current, {
          opacity: 0.72,
          scale: 0.995,
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "+=420",
            scrub: true,
          },
        });
      }
    }, container);

    return () => ctx.revert();
  }, [circles, prefersReducedMotion]);

  const handleOpenProject = (projectId: string, element: HTMLButtonElement) => {
    const index = projects.findIndex((project) => project.id === projectId);
    if (index === -1) {
      return;
    }
    setActiveIndex(index);
    setActiveElement(element);
  };

  const handleCloseProject = () => {
    setActiveIndex(null);
    setActiveElement(null);
  };

  const handleNext = () => {
    if (activeIndex === null) {
      return;
    }
    setActiveElement(null);
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % projects.length
    );
  };

  const handlePrev = () => {
    if (activeIndex === null) {
      return;
    }
    setActiveElement(null);
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + projects.length) % projects.length
    );
  };

  circleRefs.current = [];

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0" aria-hidden="true">
        {circles.map((circle, index) => {
          const project = projects.find(
            (item) => item.id === circle.projectId
          );
          if (!project) {
            return null;
          }
          return (
            <FloatingCircle
              key={circle.id}
              project={project}
              size={circle.size}
              style={circle.style}
              depth={circle.depth}
              setRef={(element) => {
                if (element) {
                  circleRefs.current[index] = element;
                }
              }}
              onClick={handleOpenProject}
            />
          );
        })}
      </div>

      <div
        ref={textRef}
        className="relative z-10 max-w-2xl px-6 text-center"
      >
        <p className="text-xs uppercase tracking-[0.4em] text-[var(--muted)]">
          Offmenu Studio
        </p>
        <h1 className="mt-6 text-3xl font-semibold leading-[1.2] tracking-tight md:text-5xl">
          AI-native studio building brands and web experiences for high-growth
          startups
        </h1>
        <p className="mt-6 text-base text-[var(--muted)] md:text-lg">
          Calm, premium, motion-first interfaces that feel inevitable.
        </p>
      </div>

      <ProjectViewer
        projects={projects}
        activeIndex={activeIndex}
        activeElement={activeElement}
        onClose={handleCloseProject}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </section>
  );
}
