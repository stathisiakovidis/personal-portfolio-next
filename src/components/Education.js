import React, { useRef } from "react";
import { motion, useScroll, useReducedMotion } from "framer-motion";
import AboutIcon from "./LiIcon";
import { TEXTS } from "@/custom/constants";
import KeepTogether from "./KeepTogether";
import { useTimelineHeight } from "./Hooks/useTimelineHeight";

const Details = ({ type, time, place, info, prefersReducedMotion }) => {
  const ref = useRef(null);
  return (
    <li
      ref={ref}
      className="my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-start justify-between md:w-[80%]"
    >
      <AboutIcon reference={ref} prefersReducedMotion={prefersReducedMotion} />
      <motion.div
        initial={prefersReducedMotion ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.5, type: "spring" }
        }
        viewport={{ once: true, amount: 0.3 }}
      >
        <h3 className="font-bold text-2xl sm:text-xl xs:text-lg">
          <KeepTogether text={type} />
        </h3>
        <span className="text-dark-muted font-medium dark:text-light-muted xs:text-sm">
          {time ? `${time} | ${place}` : place}
        </span>
        {info && <p className="mt-2 font-medium leading-relaxed w-full md:text-sm">{info}</p>}
      </motion.div>
    </li>
  );
};

const Education = () => {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const lineRef = useRef(null);
  const lineHeight = useTimelineHeight(ref);

  // Fill the line as it scrolls into view; complete once its end (the last
  // dot) reaches the bottom of the viewport, so it always finishes.
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start end", "end end"],
  });

  return (
    <div className="my-64 lg:my-48 md:my-32 sm:my-24">
      <h2 className="font-bold text-8xl mb-32 w-full text-center md:text-6xl xs:text-4xl md:mb-16">
        Education
      </h2>

      <div ref={ref} className="relative w-[75%] mx-auto lg:w-[90%] md:w-full">
        <motion.div
          ref={lineRef}
          className="absolute left-9 top-0 w-[4px] md:w-[2px] md:left-[30px] xs:left-[20px] bg-dark
          origin-top rounded-full dark:bg-primaryDark dark:shadow-3xl"
          style={{
            height: lineHeight ?? "100%",
            scaleY: prefersReducedMotion ? 1 : scrollYProgress,
          }}
        />
        <ul className="w-full flex flex-col items-start justify-between ml-2">
          <Details
            type={TEXTS.education.bachelors.title}
            time={TEXTS.education.bachelors.time}
            place={TEXTS.education.bachelors.place}
            info={TEXTS.education.bachelors.field}
            prefersReducedMotion={prefersReducedMotion}
          />

          <Details
            type={TEXTS.education.awsDeveloper.title}
            time={TEXTS.education.awsDeveloper.time}
            place={TEXTS.education.awsDeveloper.place}
            info={TEXTS.education.awsDeveloper.field}
            prefersReducedMotion={prefersReducedMotion}
          />

          <Details
            type={TEXTS.education.awsSolutionsArchitect.title}
            time={TEXTS.education.awsSolutionsArchitect.time}
            place={TEXTS.education.awsSolutionsArchitect.place}
            info={TEXTS.education.awsSolutionsArchitect.field}
            prefersReducedMotion={prefersReducedMotion}
          />
        </ul>
      </div>
    </div>
  );
};

export default Education;
