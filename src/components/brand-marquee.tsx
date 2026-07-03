"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";

const items = [
  "Software Development",
  "AI Solutions",
  "Website Development",
  "Mobile App Development",
  "Cloud Solutions",
  "IT Consulting",
  "Architecture",
  "Interior Design",
  "Planning & BIM",
  "3D Visualization",
  "Project Management",
];

export function BrandMarquee() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 28,
      repeat: -1,
      ease: "none",
    });

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <div className="overflow-hidden rounded-full border border-border/60 bg-background/70 py-3 backdrop-blur-2xl">
      <div ref={trackRef} className="flex w-[200%] items-center gap-3">
        {[...items, ...items].map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-3 rounded-full border border-border/70 bg-white/60 px-4 py-2 text-sm font-medium text-foreground/85 dark:bg-white/5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}