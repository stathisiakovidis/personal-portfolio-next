import { useReducedMotion } from "framer-motion";
import React from "react";

// Looping hero illustration. A muted video is ~20x smaller than the original
// GIF; the poster shows instantly and is all that reduced-motion users see.
const HeroAnimation = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <video
      key={prefersReducedMotion ? "still" : "animated"}
      className="h-auto w-full rounded-3xl dark:ring-1 dark:ring-light/10"
      width={680}
      height={428}
      poster="/images/profile/developer-anim-poster.webp"
      autoPlay={!prefersReducedMotion}
      loop
      muted
      playsInline
      preload={prefersReducedMotion ? "none" : "auto"}
      aria-label="Animated illustration of a developer working at a laptop"
      role="img"
    >
      <source src="/images/profile/developer-anim.mp4" type="video/mp4" />
      <source src="/images/profile/developer-anim.webm" type="video/webm" />
    </video>
  );
};

export default HeroAnimation;
