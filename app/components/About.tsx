"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "./ui/card";
import SectionWrapper from "./SectionWrapper";
import { fadeInLeft, fadeInRight, staggerContainer } from "@/lib/animation";
import { cn } from "@/lib/utils";

const coreSkills = [
  "Sales Strategies",
  "Negotiation Skills",
  "Problem-Solving",
  "Time Management",
  "Presentation Skills",
  "Team Collaboration",
  "AI Tools: ChatGPT, Cursor, Prompt Engineering, AI-Powered Excel",
];

const professionalSummary =
  "Versatile professional with 10+ years of experience in accounting, banking, insurance, and client services. Skilled in financial management, reporting, and customer relations, with strong problem-solving and communication abilities. Adept at adapting to dynamic environments and committed to driving organizational growth.";

export default function About() {
  return (
    <SectionWrapper id="about">
      {/* Content: Two-column on desktop, stacked on mobile */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
        {/* Left Column: About Me Heading + Professional Summary */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInLeft}
          className="flex-1 space-y-6 pt-6 sm:pt-8 md:pt-10 lg:pt-12"
        >
          {/* Section Heading */}
          <div>
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInLeft}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-semibold text-foreground mb-4"
            >
              About Me
              <span className="block w-20 sm:w-24 md:w-32 h-1 bg-[hsl(var(--color-accent))] mt-3" />
            </motion.h2>
          </div>
          <p className="text-base sm:text-lg md:text-xl text-foreground/90 leading-relaxed">
            {professionalSummary}
          </p>
        </motion.div>

        {/* Right Column: Core Skills */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInRight}
          className="flex-1 w-full lg:w-auto"
        >
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[hsl(var(--color-accent))] mb-4">
              Core Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
              {coreSkills.map((skill, index) => (
                <motion.div
                  key={skill}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { delay: index * 0.05 },
                    },
                  }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="border-border/50 hover:border-[hsl(var(--color-accent))]/50 transition-colors bg-card/50">
                    <CardContent className="p-4 sm:p-5">
                      <p className="text-sm sm:text-base text-foreground/80 font-medium">
                        {skill}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}



