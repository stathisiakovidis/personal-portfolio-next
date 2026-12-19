import React, { useRef } from "react";
import { motion, useScroll, useReducedMotion } from "framer-motion";
import LiIcon from "./LiIcon";
import { TEXTS } from "@/custom/constants";
import { useTimelineHeight } from "./Hooks/useTimelineHeight";

const Details = ({
  position,
  company,
  companyLink,
  time,
  address,
  work,
  highlights = [],
  prefersReducedMotion,
}) => {
  const ref = useRef(null);
  return (
    <li
      ref={ref}
      className="my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-start justify-between md:w-[80%]"
    >
      <LiIcon reference={ref} prefersReducedMotion={prefersReducedMotion} />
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
        <h3 className="capitalize font-bold text-2xl sm:text-xl xs:text-lg">
          {position}{" "}
          <a
            className="capitalize text-primary dark:text-primaryDark underline-offset-4
              decoration-2 hover:underline"
            href={companyLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            @{company}
          </a>
        </h3>
        <span className="capitalize text-dark-muted font-medium dark:text-light-muted xs:text-sm">
          {time} | {address}
        </span>
        {work && (
          <p className="mt-2 whitespace-pre-line font-medium leading-relaxed w-full md:text-sm">
            {work}
          </p>
        )}
        {highlights.length > 0 && (
          <ul className="mt-3 w-full list-disc space-y-2 pl-5 font-medium leading-relaxed
            marker:text-primary dark:marker:text-primaryDark md:text-sm">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </motion.div>
    </li>
  );
};

const Experience = () => {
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
        Experience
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
        <ul className="w-full flex flex-col items-start justify-between ml-4 xs:ml-2">
          <Details
            position={TEXTS.experience.exp2.title}
            company={TEXTS.experience.exp2.company}
            companyLink={TEXTS.experience.exp2.companyLink}
            time={TEXTS.experience.exp2.time}
            address={TEXTS.experience.exp2.companyAddress}
            work={TEXTS.experience.exp2.description}
            highlights={TEXTS.experience.exp2.highlights}
            prefersReducedMotion={prefersReducedMotion}
          />

          <Details
            position={TEXTS.experience.exp1.title}
            company={TEXTS.experience.exp1.company}
            companyLink={TEXTS.experience.exp1.companyLink}
            time={TEXTS.experience.exp1.time}
            address={TEXTS.experience.exp1.companyAddress}
            work={TEXTS.experience.exp1.description}
            prefersReducedMotion={prefersReducedMotion}
          />

          <Details
            position={TEXTS.experience.intern.title}
            company={TEXTS.experience.intern.company}
            companyLink={TEXTS.experience.intern.companyLink}
            time={TEXTS.experience.intern.time}
            address={TEXTS.experience.intern.companyAddress}
            work={TEXTS.experience.intern.description}
            prefersReducedMotion={prefersReducedMotion}
          />
        </ul>
      </div>
    </div>
  );
};

export default Experience;
