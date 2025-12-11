"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { fadeInUp, fadeInLeft, fadeInRight } from "@/lib/animation";
import { cn } from "@/lib/utils";
import GradientMesh from "./GradientMesh";

export default function Hero() {
  const scrollToExperience = () => {
    const experienceSection = document.getElementById("experience");
    if (experienceSection) {
      experienceSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const sectionClassName = cn(
    "relative min-h-screen flex items-center justify-center overflow-hidden",
    "bg-[#0f0f0f] transition-colors duration-700"
  );

  return (
    <section id="home" className={sectionClassName}>
      <GradientMesh className="opacity-80" />
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#facc15]/18 blur-[220px] mix-blend-soft-light lg:h-[420px] lg:w-[420px]" />
      </div>

      <div className="container-responsive relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInLeft}
            className="flex-1 text-center lg:text-left space-y-6 lg:space-y-8"
          >
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.1 }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-semibold text-foreground leading-tight">
                Muhammad <span className="text-[hsl(var(--color-accent))]">Umair</span>
              </h1>
            </motion.div>

            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium text-foreground/90 leading-relaxed">
                Accounts &amp; Client Relations Expert | Finance | Visa | Insurance
              </p>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                10+ years of experience in accounting, banking, insurance, and
                client services — blending precision and empathy.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4"
            >
              <Button
                size="lg"
                onClick={scrollToExperience}
                className="group min-w-[180px]"
              >
                View Experience
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <a
                href="/assets/Resume.pdf"
                download="Muhammad-Umair-Resume.pdf"
                className={cn(
                  "inline-flex items-center justify-center",
                  "h-11 px-8 rounded-md text-sm font-medium",
                  "border border-input bg-background",
                  "hover:bg-accent hover:text-accent-foreground",
                  "transition-colors min-w-[180px]"
                )}
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeInRight}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
            className="flex-shrink-0 hidden lg:block"
          >
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5, type: "spring" }}
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(245,158,11,0.15)] transition-colors duration-700"
            >
              <Image
                src="/assets/profile-picture.jpeg"
                alt="Portrait of Muhammad Umair"
                fill
                sizes="(min-width: 1280px) 20rem, (min-width: 1024px) 16rem, 60vw"
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/60" />
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.5 }}
            className="flex-shrink-0 lg:hidden"
          >
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5, type: "spring" }}
              className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(245,158,11,0.12)] mx-auto transition-colors duration-700"
            >
              <Image
                src="/assets/profile-picture.jpeg"
                alt="Portrait of Muhammad Umair"
                fill
                sizes="(min-width: 640px) 14rem, 60vw"
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/60" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
