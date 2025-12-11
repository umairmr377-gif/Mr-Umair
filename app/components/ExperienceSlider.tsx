"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { cn } from "@/lib/utils";
import { experienceItems } from "@/app/data/experience";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function ExperienceSlider() {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const [navReady, setNavReady] = useState(false);

  useEffect(() => {
    setNavReady(true);
  }, []);

  useEffect(() => {
    if (!navReady) return;
    if (!swiperRef.current) return;
    if (!prevRef.current || !nextRef.current) return;

    const swiper = swiperRef.current;
    if (typeof swiper.params.navigation === "boolean") {
      swiper.params.navigation = {
        enabled: true,
        prevEl: prevRef.current,
        nextEl: nextRef.current,
      };
    } else if (swiper.params.navigation) {
      swiper.params.navigation.prevEl = prevRef.current;
      swiper.params.navigation.nextEl = nextRef.current;
    }

    swiper.navigation.destroy();
    swiper.navigation.init();
    swiper.navigation.update();
  }, [navReady]);

  return (
    <div className="relative group">
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={32}
        slidesPerView={1}
        loop
        speed={700}
        centeredSlides
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        breakpoints={{
          768: {
            spaceBetween: 36,
          },
          1024: {
            spaceBetween: 48,
          },
        }}
      >
        {experienceItems.map((experience) => (
          <SwiperSlide key={`${experience.title}-${experience.period}`}>
            <motion.article
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="px-1 py-3 sm:py-4"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-[1.75rem] bg-gradient-to-r from-cyan-400/20 via-transparent to-amber-400/20 blur-3xl opacity-60" />
                <div className="relative rounded-[1.75rem] bg-gradient-to-r from-cyan-400/40 to-amber-400/40 p-[1px]">
                  <div
                    className={cn(
                      "relative rounded-[1.65rem] bg-black/60 p-6 sm:p-7",
                      "backdrop-blur-md border border-white/10",
                      "shadow-[0_0_50px_rgba(6,182,212,0.15)] transition-transform duration-500 ease-out",
                      "group-hover:-translate-y-1 group-hover:shadow-[0_0_70px_rgba(245,158,11,0.18)]"
                    )}
                  >
                    <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                      <div>
                        <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-200/70">
                          {experience.period}
                        </p>
                        <h3 className="mt-2 text-xl sm:text-2xl font-serif font-semibold text-slate-100">
                          {experience.title}
                        </h3>
                        <p className="mt-2 text-base font-medium text-amber-200/90">
                          {experience.company}
                          <span className="text-slate-400">
                            {experience.location ? ` · ${experience.location}` : ""}
                          </span>
                        </p>
                      </div>
                    </div>
                    <ul className="space-y-2.5 text-sm sm:text-base text-slate-200/90">
                      {experience.points.map((point) => (
                        <li key={point} className="relative pl-6 leading-relaxed">
                          <span className="absolute left-0 top-2 h-2 w-2 rounded-full bg-gradient-to-r from-cyan-400 to-amber-400 shadow-[0_0_8px_rgba(252,211,77,0.6)]" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.article>
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        ref={prevRef}
        aria-label="Previous experience"
        className={cn(
          "absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/10",
          "bg-white/10 p-3 text-slate-100 shadow-lg backdrop-blur-md transition duration-300",
          "hover:bg-white/20 hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/60",
          "md:-left-14 md:opacity-0 md:group-hover:opacity-100"
        )}
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      <button
        ref={nextRef}
        aria-label="Next experience"
        className={cn(
          "absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/10",
          "bg-white/10 p-3 text-slate-100 shadow-lg backdrop-blur-md transition duration-300",
          "hover:bg-white/20 hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/60",
          "md:-right-14 md:opacity-0 md:group-hover:opacity-100"
        )}
      >
        <ArrowRight className="h-5 w-5" />
      </button>
    </div>
  );
}

