"use client";

import { motion } from "framer-motion";
import Hero from "./components/Hero";
import About from "./components/About";
import ExperienceTimeline from "./components/ExperienceTimeline";
import EducationSkills from "./components/EducationSkills";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <About />

      {/* Experience Section */}
      <ExperienceTimeline />

      {/* Education & Skills Section */}
      <EducationSkills />

      {/* Contact Section */}
      <Contact />
    </div>
  );
}

