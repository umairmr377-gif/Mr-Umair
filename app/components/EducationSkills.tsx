"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "./ui/card";
import SectionWrapper from "./SectionWrapper";
import { fadeInLeft, fadeInRight, staggerContainer } from "@/lib/animation";
import { GraduationCap, Award, BookOpen } from "lucide-react";

const education = [
  {
    degree: "Bachelor's Degree",
    field: "Commerce / Business Administration",
    institution: "University (Details to be updated)",
    year: "Graduate",
  },
];

const certifications = [
  "Accounting & Financial Management",
  "Insurance & Risk Management",
  "Visa Processing & Documentation",
  "Customer Relations & Service Excellence",
];

const technicalSkills = [
  "Microsoft Excel (Advanced)",
  "Financial Reporting & Analysis",
  "ERP Systems",
  "CRM Software",
  "Documentation & Record Keeping",
];

export default function EducationSkills() {
  return (
    <SectionWrapper id="education-skills">
      {/* Section Heading */}
      <div className="mb-10 sm:mb-12 md:mb-16 text-center">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInLeft}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-semibold text-foreground mb-4 inline-block"
        >
          Education & Skills
          <span className="block w-24 sm:w-32 md:w-40 h-1 bg-[hsl(var(--color-accent))] mt-3 mx-auto" />
        </motion.h2>
      </div>

      {/* Content Grid: Education & Certifications */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mb-10 lg:mb-16 items-start">
        {/* Education Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInLeft}
          className="flex-1 w-full"
        >
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="h-6 w-6 sm:h-7 sm:w-7 text-[hsl(var(--color-accent))]" />
            <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[hsl(var(--color-accent))]">
              Education
            </h3>
          </div>
          <div className="space-y-4">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-border/50 hover:border-[hsl(var(--color-accent))]/50 transition-colors bg-card/50">
                  <CardContent className="p-6 sm:p-7">
                    <h4 className="text-lg sm:text-xl font-semibold text-foreground mb-3">
                      {edu.degree}
                    </h4>
                    <p className="text-base text-foreground/90 mb-2">{edu.field}</p>
                    <p className="text-sm text-muted-foreground mb-1">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground mt-3 font-medium">{edu.year}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInRight}
          className="flex-1 w-full"
        >
          <div className="flex items-center gap-3 mb-6">
            <Award className="h-6 w-6 sm:h-7 sm:w-7 text-[hsl(var(--color-accent))]" />
            <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[hsl(var(--color-accent))]">
              Certifications & Specializations
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert}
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
                <Card className="border-border/50 hover:border-[hsl(var(--color-accent))]/50 transition-colors bg-card/50 h-full">
                  <CardContent className="p-5 sm:p-6">
                    <p className="text-sm sm:text-base text-foreground/80 font-medium">
                      {cert}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Technical Skills Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInLeft}
        className="mt-8 lg:mt-12"
      >
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="h-6 w-6 sm:h-7 sm:w-7 text-[hsl(var(--color-accent))]" />
          <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[hsl(var(--color-accent))]">
            Technical Skills
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {technicalSkills.map((skill, index) => (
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
              <Card className="border-border/50 hover:border-[hsl(var(--color-accent))]/50 transition-colors bg-card/50 h-full">
                <CardContent className="p-5 sm:p-6">
                  <p className="text-sm sm:text-base text-foreground/80 font-medium">
                    {skill}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}



