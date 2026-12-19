import { useReducedMotion } from "framer-motion";
import { useRouter } from "next/router";
import React from "react";

// Looping hero illustration. A muted video is ~20x smaller than the original
// GIF; the poster shows instantly and is all that reduced-motion users see.
const HeroAnimation = () => {
  const prefersReducedMotion = useReducedMotion();
  // GitHub Pages serves the site under a sub-path (basePath); plain string
  // URLs in <video> are not prefixed automatically, so add it here.
  const { basePath } = useRouter();
  const src = (path) => `${basePath}/images/profile/${path}`;

  return (
    <video
      key={prefersReducedMotion ? "still" : "animated"}
      className="h-auto w-full rounded-3xl dark:ring-1 dark:ring-light/10"
      width={680}
      height={428}
      poster={src("developer-anim-poster.webp")}
      autoPlay={!prefersReducedMotion}
      loop
      muted
      playsInline
      preload={prefersReducedMotion ? "none" : "auto"}
      aria-label="Animated illustration of a developer working at a laptop"
      role="img"
    >
      <source src={src("developer-anim.mp4")} type="video/mp4" />
      <source src={src("developer-anim.webm")} type="video/webm" />
    </video>
  );
};

export default HeroAnimation;
