"use client";

import { Github, Linkedin, Twitter } from "lucide-react";
import { motion } from "framer-motion";
import GradientMesh from "./GradientMesh";

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/umairmr377-gif",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/mr-umair-73817921b/",
    label: "LinkedIn",
  },
  {
    icon: Twitter,
    href: "https://twitter.com",
    label: "Twitter",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black/60 backdrop-blur-md transition-colors duration-700">
      <GradientMesh className="opacity-50" />
      <div className="container-responsive relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          className="flex items-center justify-start gap-5 py-4"
          >
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + index * 0.05 }}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                className="text-slate-300 hover:text-[hsl(var(--color-accent))] transition-colors duration-700"
                  aria-label={social.label}
                >
                  <Icon size={22} className="md:w-6 md:h-6" strokeWidth={1.5} />
                </motion.a>
              );
            })}
          </motion.div>
      </div>
    </footer>
  );
}
