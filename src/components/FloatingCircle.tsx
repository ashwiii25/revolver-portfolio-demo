"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import type { Project } from "./ProjectViewer";

type FloatingCircleProps = {
  project: Project;
  size: "sm" | "md" | "lg";
  style: CSSProperties;
  depth: number;
  onClick: (projectId: string, element: HTMLButtonElement) => void;
  setRef: (element: HTMLButtonElement | null) => void;
};

const sizeClasses: Record<FloatingCircleProps["size"], string> = {
  sm: "h-20 w-20 md:h-24 md:w-24",
  md: "h-28 w-28 md:h-32 md:w-32",
  lg: "h-36 w-36 md:h-44 md:w-44",
};

const imageSizes: Record<FloatingCircleProps["size"], string> = {
  sm: "(max-width: 768px) 96px, 128px",
  md: "(max-width: 768px) 128px, 176px",
  lg: "(max-width: 768px) 160px, 220px",
};

export default function FloatingCircle({
  project,
  size,
  style,
  depth,
  onClick,
  setRef,
}: FloatingCircleProps) {
  return (
    <button
      type="button"
      aria-label={`Open ${project.title} project`}
      data-depth={depth}
      ref={setRef}
      style={style}
      className={`floating-circle relative ${sizeClasses[size]} transform-gpu`}
      onClick={(event) => onClick(project.id, event.currentTarget)}
    >
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes={imageSizes[size]}
        className="object-cover"
      />
      <span
        className="absolute inset-0 rounded-full bg-black/10"
        aria-hidden="true"
      />
    </button>
  );
}
