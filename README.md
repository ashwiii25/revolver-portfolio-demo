# Offmenu Replica

Pixel-focused replica of the Offmenu visual system with GSAP-driven scroll motion, floating orbits, and a sliding menu panel. Built with Next.js App Router, Tailwind CSS, GSAP + ScrollTrigger, and Lenis for smooth scrolling.

## Getting Started

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

## Static Hosting

This project is configured for static export. Run the build and host the generated `out` folder on your static host.

```bash
npm run build
```

## Notes

- Floating circles currently use gradient placeholders. Swap these for real project imagery when ready.
- Animations respect prefers-reduced-motion.
- All motion is GPU-friendly (translate, scale, opacity).
