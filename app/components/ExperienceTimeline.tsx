"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { fadeInUp } from "@/lib/animation";

const ExperienceSlider = dynamic(() => import("./ExperienceSlider"), {
  ssr: false,
  loading: () => (
    <div className="relative mx-auto w-full max-w-6xl py-12">
      <div className="h-[420px] rounded-[1.75rem] border border-white/10 bg-black/40 backdrop-blur-md" />
    </div>
  ),
});

export default function ExperienceTimeline() {
  return (
    <SectionWrapper id="experience" className="relative">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="mb-6 sm:mb-8 text-center"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold mb-3 sm:mb-4">
          Professional Experience
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
          A glimpse into my journey of expertise and growth.
        </p>
      </motion.div>
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="relative mx-auto w-full max-w-4xl"
      >
        <ExperienceSlider />
      </motion.div>
    </SectionWrapper>
  );
}

