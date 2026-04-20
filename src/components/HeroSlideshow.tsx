"use client";

import { useEffect, useMemo, useState } from "react";

type HeroSlideshowProps = {
  images: string[];
  intervalMs?: number;
  heightClassName?: string;
};

export default function HeroSlideshow({
  images,
  intervalMs = 2000,
  heightClassName = "h-[560px]",
}: HeroSlideshowProps) {
  const safeImages = useMemo(() => images.filter(Boolean), [images]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (safeImages.length <= 1) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % safeImages.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs, safeImages.length]);

  if (safeImages.length === 0) return null;

  return (
    <div className={`relative w-full ${heightClassName} overflow-hidden`}>
      {safeImages.map((src, idx) => (
        <img
          key={`${src}-${idx}`}
          src={src}
          alt=""
          className={[
            "absolute inset-0 h-full w-full object-cover",
            "transition-opacity duration-700 ease-in-out",
            idx === active ? "opacity-100" : "opacity-0",
          ].join(" ")}
          loading={idx === active ? "eager" : "lazy"}
          referrerPolicy="no-referrer"
        />
      ))}
    </div>
  );
}

