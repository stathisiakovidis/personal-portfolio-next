import { motion, useReducedMotion } from "framer-motion";
import React, { useRef } from "react";

const Skill = ({ name, x, y, prefersReducedMotion }) => {
  const ref = useRef(null);
  return (
    <motion.div
      ref={ref}
      whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
      initial={prefersReducedMotion ? { x: x, y: y } : { x: 0, y: 0 }}
      whileInView={
        prefersReducedMotion
          ? { x: x, y: y }
          : { x: x, y: y, transition: { duration: 1.5 } }
      }
      viewport={{ once: true }}
      className="w-max origin-center absolute shadow-md
       font-semibold bg-dark text-light py-3 px-6 rounded-full dark:bg-light dark:text-dark
       lg:py-2 lg:px-4 md:text-sm md:py-1.5 md:px-3"
    >
      {name}
    </motion.div>
  );
};

const MobileSkill = ({ name, prefersReducedMotion }) => {
  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5 }}
      viewport={{ once: true }}
      className="font-semibold bg-dark text-light py-2 px-4 rounded-full dark:bg-light dark:text-dark
       text-sm"
    >
      {name}
    </motion.div>
  );
};

// x / y are the bubble's offset from the centre of the orbit, in vw.
const skills = [
  { name: "AWS", x: "0vw", y: "-20vw" },
  { name: "AWS CDK", x: "-14vw", y: "-21vw" },
  { name: "GitHub Actions", x: "20vw", y: "-19vw" },
  { name: "Docker", x: "16vw", y: "0vw" },
  { name: "Python", x: "-15vw", y: "-4vw" },
  { name: "TypeScript", x: "15vw", y: "-12vw" },
  { name: "Node.js", x: "-5vw", y: "-10vw" },
  { name: "JavaScript", x: "20vw", y: "6vw" },
  { name: "Bash", x: "-20vw", y: "2vw" },
  { name: "Grafana", x: "0vw", y: "12vw" },
  { name: "Kotlin", x: "-20vw", y: "-15vw" },
  { name: "Java", x: "32vw", y: "-5vw" },
  { name: "Git", x: "-35vw", y: "-5vw" },
  { name: "DynamoDB", x: "25vw", y: "15vw" },
  { name: "CloudFormation", x: "-23vw", y: "16vw" },
];

const Skills = () => {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <h2 className="font-bold text-8xl mt-64 w-full text-center lg:mt-48 md:text-6xl md:mt-32 sm:mt-24 xs:text-4xl">
        Skills
      </h2>

      {/* Desktop/Tablet circular layout. Height is in vw like the bubble
          offsets, and the clip is a true ellipse, so rings and bubbles stay
          inside the orbit on any window shape. */}
      <div
        ref={ref}
        className="w-full h-[58vw] xl:h-[64vw] lg:h-[66vw] md:h-[74vw] relative bg-circularLight dark:bg-circularDark
        flex items-center justify-center mb-64 md:mb-32 rounded-[50%]
        lg:bg-circularLightLg lg:dark:bg-circularDarkLg md:bg-circularLightMd md:dark:bg-circularDarkMd
        sm:hidden"
      >
        <motion.div
          whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
          className="flex rounded-full font-semibold bg-dark text-light p-8 shadow-xl shadow-primary/30
          dark:shadow-primaryDark/30
          dark:bg-light dark:text-dark lg:p-6 md:p-4"
        >
          DevOps
        </motion.div>

        {skills.map(({ name, x, y }) => (
          <Skill key={name} name={name} x={x} y={y} prefersReducedMotion={prefersReducedMotion} />
        ))}
      </div>

      {/* Mobile grid layout */}
      <div className="hidden sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3 sm:py-8 sm:mb-16">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5 }}
          viewport={{ once: true }}
          className="font-bold bg-dark text-light py-3 px-6 rounded-full dark:bg-light dark:text-dark"
        >
          DevOps
        </motion.div>
        {skills.map(({ name }) => (
          <MobileSkill key={name} name={name} prefersReducedMotion={prefersReducedMotion} />
        ))}
      </div>
    </>
  );
};

export default Skills;
