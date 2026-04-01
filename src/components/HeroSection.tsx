"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const heroSlides = [
  {
    subtitle: "Empowering businesses through innovative solutions and sustainable practices that drive growth and create lasting value",
    video: "/videos/background1.mp4",
  },
  {
    subtitle: "Committed to delivering exceptional results through dedication, expertise, and a passion for continuous improvement",
    video: "/videos/background2.mp4",
  },
  {
    subtitle: "People, Customer Success, Excellence, Innovation, Teamwork, Openness, Social Responsibility and Sustained Profitability",
    video: "/videos/background.mp4",
  },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [prevSlide, nextSlide]);

  return (
    <section
      className="relative h-screen w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {/* Background Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src={heroSlides[currentSlide].video} type="video/mp4" />
          </video>

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60" />
        </motion.div>
      </AnimatePresence>

      {/* Content Container */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-5xl"
          >
            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-6 text-5xl font-black tracking-tight md:text-6xl lg:text-7xl"
            >
              {currentSlide === 0 ? (
                <>
                  Building{" "}
                  <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                    Tomorrow
                  </span>{" "}
                  <span className="bg-gradient-to-r from-[#00D4FF] via-[#CDA434] to-[#00E0FF] bg-clip-text text-transparent">
                    Together
                  </span>
                </>
              ) : currentSlide === 1 ? (
                <>
                  Excellence in{" "}
                  <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                    Every
                  </span>{" "}
                  <span className="bg-gradient-to-r from-[#CDA434] to-[#E0B440] bg-clip-text text-transparent">
                    Endeavor
                  </span>
                </>
              ) : (
                <>
                  Skyloft -{" "}
                  <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                    Corporate
                  </span>{" "}
                  <span className="bg-gradient-to-r from-[#CDA434] to-[#E0B440] bg-clip-text text-transparent">
                    Values
                  </span>
                </>
              )}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mb-10 text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-white/90"
            >
              {heroSlides[currentSlide].subtitle}
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <Button
                size="lg"
                className="h-14 px-10 text-lg font-semibold rounded-full bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] text-[#0B1425] hover:from-[#00E0FF] hover:to-[#00D4FF] transition-all duration-300 shadow-[0_10px_30px_rgba(0,212,255,0.25)] hover:shadow-[0_20px_40px_rgba(0,212,255,0.35)] hover:scale-105"
              >
                READ MORE
              </Button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <motion.button
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        onClick={prevSlide}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-[#00D4FF]/20 p-4 text-white backdrop-blur-sm transition-all duration-300 hover:bg-[#00D4FF]/30 hover:scale-110"
        aria-label="Previous slide"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </motion.button>

      <motion.button
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        onClick={nextSlide}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-[#00D4FF]/20 p-4 text-white backdrop-blur-sm transition-all duration-300 hover:bg-[#00D4FF]/30 hover:scale-110"
        aria-label="Next slide"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </motion.button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 space-x-3">
        {heroSlides.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className="relative h-2 rounded-full transition-all duration-300"
            style={{
              width: index === currentSlide ? "32px" : "12px",
              backgroundColor: index === currentSlide ? "#00D4FF" : "rgba(0, 212, 255, 0.4)",
            }}
            whileHover={{ scale: 1.2 }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 right-8 z-20 hidden md:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center text-white/60"
        >
          <span className="text-xs mb-2 tracking-widest">SCROLL</span>
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
