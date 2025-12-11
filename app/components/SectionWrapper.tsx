"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeInUp, defaultViewport } from "@/lib/animation";
import GradientMesh from "./GradientMesh";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  title?: string;
  subtitle?: string;
}

export default function SectionWrapper({
  children,
  className,
  id,
  title,
  subtitle,
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      className={cn(
        "w-full relative overflow-hidden",
        "py-12 sm:py-16 md:py-20 lg:py-24",
        "px-4 sm:px-6 md:px-8 lg:px-12",
        "transition-colors duration-700",
        className
      )}
    >
      <GradientMesh className="opacity-70" />
      <div className="container-responsive relative z-10">
        {/* Optional Section Title */}
        {(title || subtitle) && (
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="text-center mb-8 sm:mb-10 md:mb-12"
          >
            {title && (
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold mb-3 sm:mb-4">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}

        {/* Section Content */}
        {children}
      </div>
    </motion.section>
  );
}
