import { motion, useScroll } from "framer-motion";

const LiIcon = ({ reference, prefersReducedMotion }) => {
  const { scrollYProgress } = useScroll({
    target: reference,
    // Fill as the item scrolls in; complete once it is fully on screen, which
    // the last item can always reach (the footer sits below it).
    offset: ["start end", "end end"],
    layoutEffect: false,
  });

  return (
    <figure className="stroke-dark absolute left-0 dark:stroke-light">
      <svg
        className="-rotate-90 md:w-[60px] md:h-[60px] xs:w-[40px] xs:h-[40px]"
        width="75"
        height="75"
        viewBox="0 0 100 100"
      >
        <circle
          cx="75"
          cy="50"
          r="20"
          pathLength="1"
          className="stroke-primary stroke-1 fill-none dark:stroke-primaryDark"
        />
        <motion.circle
          cx="75"
          cy="50"
          r="20"
          pathLength="1"
          className="fill-light stroke-[5px] dark:fill-dark"
          style={prefersReducedMotion ? { pathLength: 1 } : { pathLength: scrollYProgress }}
        />
        <circle
          cx="75"
          cy="50"
          r="10"
          pathLength="1"
          className={`stroke-1 fill-primary dark:fill-primaryDark ${
            prefersReducedMotion ? "" : "animate-pulse"
          }`}
        />
      </svg>
    </figure>
  );
};

export default LiIcon;
