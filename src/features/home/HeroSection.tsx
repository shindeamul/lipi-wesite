


import { motion, AnimatePresence } from "framer-motion";
import { useRotatingPhrases } from "@/shared/hooks/useRotatingPhrases";
import VIDEO_SRC from "@/assets/hero.mp4";

const HERO_PHRASES = [
  "We make learning playable.",
  "We turn epics into play.",
  "We build games kids love.",
  "We make practice feel fun.",
];


export function HeroSection() {
  const { currentPhrase, currentIndex, prefersReducedMotion } =
    useRotatingPhrases({
      phrases: HERO_PHRASES,
      intervalMs: 2800,
    });

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        poster=""
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      {/* Fallback gradient background (shows if video fails) */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 -z-10" />

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />

      {/* Hero Text - Bottom Left */}
      <div className="absolute bottom-20 left-6 md:left-16 lg:left-24 max-w-2xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
          <span className="block">At Lipi,</span>
          <span className="block h-[1.2em] overflow-hidden">
            <AnimatePresence mode="wait">
              {prefersReducedMotion ? (
                <span key={currentIndex}>{currentPhrase}</span>
              ) : (
                <motion.span
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="block"
                >
                  {currentPhrase}
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </h1>
      </div>
    </section>
  );
}
