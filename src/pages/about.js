import Layout from "@/components/Layout";
import Head from "next/head";
import Image from "next/image";
import profile from "../../public/images/profile/developer-pic.webp";
import { useInView, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import AnimatedText from "@/components/AnimatedText";
import TransitionEffect from "@/components/TransitionEffect";
import KeepTogether from "@/components/KeepTogether";
import { SEO_META, PROFESSIONAL_DESCRIPTIONS } from "@/custom/constants";

function AnimatedNumberFramerMotion({ value }) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    duration: prefersReducedMotion ? 0 : 3000,
  });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [motionValue, value, isInView]);

  useEffect(() => {
    // For reduced motion, set value immediately
    if (prefersReducedMotion && ref.current) {
      ref.current.textContent = value;
      return;
    }

    return springValue.on("change", (latest) => {
      if (ref.current && latest.toFixed(0) <= value) {
        ref.current.textContent = latest.toFixed(0);
      }
    });
  }, [springValue, value, prefersReducedMotion]);

  return <span ref={ref} />;
}

export default function About() {
  return (
    <>
      <Head>
        <title>{SEO_META.aboutPage.title}</title>
        <meta
          name="description"
          content={SEO_META.aboutPage.description}
        />
        <meta property="og:title" content={SEO_META.aboutPage.ogTitle} />
        <meta property="og:description" content={SEO_META.aboutPage.ogDescription} />
        <meta name="twitter:title" content={SEO_META.aboutPage.twitterTitle} />
        <meta name="twitter:description" content={SEO_META.aboutPage.twitterDescription} />
      </Head>
      <TransitionEffect />
      <main
        className={`flex  w-full flex-col items-center justify-center dark:text-light`}
      >
        <Layout className="pt-16">
          <AnimatedText
            text="Passion Fuels Purpose!"
            className="mb-16 text-8xl! leading-tight! lg:text-7xl! sm:text-6xl! xs:text-4xl! sm:mb-8"
          />

          <div className="grid w-full grid-cols-8 gap-16 sm:gap-8">
            <div className="col-span-3 flex flex-col items-start justify-start xl:col-span-4 md:order-2 
            md:col-span-8">
              <h2 className="mb-4 text-lg font-bold uppercase text-dark-muted dark:text-light-muted">
                BIOGRAPHY
              </h2>
              <p className="font-medium leading-relaxed">
                {PROFESSIONAL_DESCRIPTIONS.aboutDescription[0]}
              </p>
              <p className="my-4 font-medium leading-relaxed">
                {PROFESSIONAL_DESCRIPTIONS.aboutDescription[1]}
              </p>
              <p className="font-medium leading-relaxed">
                <KeepTogether text={PROFESSIONAL_DESCRIPTIONS.aboutDescription[2]} />
              </p>
            </div>
            <div className="relative col-span-3 h-max rounded-2xl border-2 border-solid border-dark 
            bg-light p-8 dark:border-light dark:bg-dark
            xl:col-span-4 md:col-span-8 md:order-1
            ">
              <div
                className="absolute  top-0 -right-3 -z-10 h-[103%] w-[102%]  rounded-4xl rounded-br-3xl 
                bg-dark
        dark:bg-light  "
              />
              <Image
                className="h-auto w-full rounded-2xl"
                src={profile}
                alt="Portrait photo of Stathis Iakovidis, DevOps Engineer"
                sizes="(max-width: 768px) 100vw,
              (max-width: 1200px) 50vw,
              33vw"
                priority
              />
            </div>
            <div className="col-span-2 flex flex-col items-end justify-between xl:col-span-8 xl:flex-row
            xl:items-center md:order-3 md:flex-col md:items-center md:gap-8">
              <div
                className="flex flex-col items-end justify-center xl:items-center"
                role="group"
                aria-label="15 plus projects completed"
              >
                <span className="inline-block text-7xl font-bold md:text-6xl sm:text-5xl xs:text-4xl" aria-hidden="true">
                  <AnimatedNumberFramerMotion value={15} />+
                </span>
                <p className="mb-4 text-xl font-medium capitalize text-dark-muted dark:text-light-muted
                xl:text-center md:text-lg sm:text-base xs:text-sm" aria-hidden="true">
                  projects completed
                </p>
              </div>

              <div
                className="flex flex-col items-end justify-center xl:items-center"
                role="group"
                aria-label="5 plus years of experience"
              >
                <span className="inline-block text-7xl font-bold md:text-6xl sm:text-5xl xs:text-4xl" aria-hidden="true">
                  <AnimatedNumberFramerMotion value={5} />+
                </span>
                <p className="mb-4 text-xl font-medium capitalize text-dark-muted dark:text-light-muted
                xl:text-center md:text-lg sm:text-base xs:text-sm" aria-hidden="true">
                  Years of experience
                </p>
              </div>
            </div>
          </div>

          <Skills />
          <Experience />
          <Education />
        </Layout>
      </main>
    </>
  );
}
