"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Link as LinkIcon, Download, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import SectionWrapper from "./SectionWrapper";
import { fadeInUp, fadeInLeft, fadeInRight, defaultViewport } from "@/lib/animation";
import { cn } from "@/lib/utils";

const contactInfo = [
  {
    icon: MapPin,
    label: "Location",
    value: "Islamabad, Pakistan",
    href: null,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+92 332 8892925",
    href: "tel:+923328892925",
  },
  {
    icon: Mail,
    label: "Email",
    value: "mrumair266@gmail.com",
    href: "mailto:mrumair266@gmail.com",
  },
  {
    icon: LinkIcon,
    label: "Portfolio",
    value: "https://umair-website-livid.vercel.app",
    href: "https://umair-website-livid.vercel.app",
  },
  {
    icon: LinkIcon,
    label: "Portfolio",
    value: "https://my-portfolio-xqar.vercel.app",
    href: "https://my-portfolio-xqar.vercel.app",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Placeholder for form submission (Formspree or EmailJS integration)
    // TODO: Integrate with Formspree, EmailJS, or API route
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: "", email: "", message: "" });
      alert("Thank you for your message! I'll get back to you soon.");
    }, 1000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <SectionWrapper id="contact">
      {/* Section Heading */}
      <div className="mb-12 sm:mb-16 md:mb-20 text-center">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-semibold text-foreground mb-4 inline-block"
        >
          Get in Touch
          <span className="block w-24 sm:w-32 md:w-40 h-1 bg-[hsl(var(--color-accent))] mt-3 mx-auto" />
        </motion.h2>
      </div>

      {/* Two-column Layout: Form Left, Contact Info Right */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Left Column: Contact Form */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInLeft}
          className="flex-1"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-foreground/80 mb-2"
              >
                Name
              </label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-foreground/80 mb-2"
              >
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-foreground/80 mb-2"
              >
                Message
              </label>
              <Textarea
                id="message"
                name="message"
                placeholder="Your message..."
                rows={6}
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="flex-1 group"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
              <a
                href="/assets/Resume.pdf"
                download="Muhammad-Umair-Resume.pdf"
                className={cn(
                  "inline-flex items-center justify-center",
                  "h-11 px-8 rounded-md text-sm font-medium",
                  "bg-[hsl(var(--color-accent))] text-primary-foreground",
                  "hover:bg-[hsl(var(--color-accent))]/90",
                  "transition-colors",
                  "group"
                )}
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </div>
          </form>
        </motion.div>

        {/* Right Column: Contact Information */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInRight}
          className="flex-1"
        >
          <div className="space-y-6">
            <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[hsl(var(--color-accent))] mb-6">
              Contact Information
            </h3>
            <div className="space-y-4">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                const Component = item.href ? "a" : "div";
                
                return (
                  <motion.div
                    key={`${item.label}-${index}`}
                    initial="hidden"
                    whileInView="visible"
                    viewport={defaultViewport}
                    variants={fadeInUp}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Component
                      href={item.href || undefined}
                      target={item.href ? "_blank" : undefined}
                      rel={item.href ? "noopener noreferrer" : undefined}
                      className={cn(
                        "flex items-start gap-4 p-4 rounded-lg",
                        "border border-border/50 hover:border-[hsl(var(--color-accent))]/50",
                        "bg-card/50 hover:bg-card/80",
                        "transition-all duration-300",
                        item.href && "cursor-pointer"
                      )}
                    >
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-10 h-10 rounded-lg bg-[hsl(var(--color-accent))]/10 flex items-center justify-center">
                          <Icon className="h-5 w-5 text-[hsl(var(--color-accent))]" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm text-muted-foreground mb-1">
                          {item.label}
                        </p>
                        <p className="text-sm sm:text-base text-foreground/90 break-words">
                          {item.value}
                        </p>
                      </div>
                    </Component>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

