import { motion, useReducedMotion } from "framer-motion";
import React from "react";

const AnimatedText = ({ text, className = "", as = "h1" }) => {
  const Heading = motion[as];
  const prefersReducedMotion = useReducedMotion();

  const quote = {
    hidden: {
      opacity: 1,
    },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : {
            delay: 0.5,
            staggerChildren: 0.08,
          },
    },
  };

  const singleWord = {
    hidden: {
      opacity: prefersReducedMotion ? 1 : 0,
      y: prefersReducedMotion ? 0 : 50,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion ? { duration: 0 } : { duration: 1 },
    },
  };

  return (
    <div
      className="py-2 w-full mx-auto flex flex-col items-center justify-center text-center
    overflow-hidden sm:py-0"
    >
      <Heading
        className={`inline-block text-dark dark:text-light
      text-8xl font-bold w-full capitalize ${className} xl:text-6xl`}
        variants={quote}
        initial="hidden"
        animate="visible"
      >
        {text.split(" ").map((char, index) => {
          return (
            <motion.span
              className="inline-block"
              key={char + "-" + index}
              variants={singleWord}
            >
              {char}&nbsp;
            </motion.span>
          );
        })}
      </Heading>
    </div>
  );
};

export default AnimatedText;
