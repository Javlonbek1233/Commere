/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    productId: 'prod-macbook',
    title: 'AeroBook Pro 16"',
    subtitle: 'THE ULTIMATE WORKSTATION',
    highlight: 'Next-Gen M3 Engine',
    description: 'Forged for creators, engineers, and producers demanding uncompromised multi-threaded execution power with a gorgeous 120Hz Liquid Motion front panel.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80',
    tagline: 'M3 Pro Chip Architecture',
    btnText: 'Configure Yours'
  },
  {
    id: 'slide-2',
    productId: 'prod-max-headphones',
    title: 'AeroSound Max Studio',
    subtitle: 'THEATRICAL NOISE REDUCTION',
    highlight: 'Adaptive ANC Engineering',
    description: 'Immerse your auditory workspace in pristine clarity. Premium telescoping custom mesh fits securely with zero cranial fatigue and up to 30 hours of power.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
    tagline: 'High-Fidelity Audio Driver',
    btnText: 'Experience Sound'
  },
  {
    id: 'slide-3',
    productId: 'prod-watch-ultra',
    title: 'AeroWatch Ultra X',
    subtitle: 'TOUGHNESS BEYOND REASON',
    highlight: 'Aerospace grade titanium casing',
    description: 'Armed with precise L1/L5 dual-frequency satellite routes, marine water-depth telemetry, extreme thermal resistance, and a glowing 3000-nits touch face.',
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Up to 72 Hours Backup Battery',
    btnText: 'Explore Ultra'
  }
];

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % HERO_SLIDES.length);
    }, 6000); // 6s rotation

    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[currentIndex];

  return (
    <div className="relative w-full overflow-hidden rounded-3xl bg-neutral-100 border border-neutral-200/50 h-[360px] sm:h-[450px] lg:h-[500px]">
      
      {/* Slide graphics */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="absolute inset-0 h-full w-full"
        >
          {/* Unsplash Background Banner & Ambient Layer */}
          <img
            src={currentSlide.image}
            alt={currentSlide.title}
            className="h-full w-full object-cover select-none"
            referrerPolicy="no-referrer"
          />
          {/* Apple-style gradient shade: fades into text nicely */}
          <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-r from-neutral-950/85 via-neutral-950/50 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Floating text content */}
      <div className="absolute inset-0 flex items-center justify-start px-6 sm:px-12 lg:px-16 text-white">
        <div className="max-w-xl space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id + '-content'}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.45 }}
              className="space-y-3 sm:space-y-4"
            >
              
              <div className="inline-flex items-center space-x-1.5 rounded-full bg-white/10 border border-white/10 px-3 py-1 text-[10px] font-bold tracking-widest text-white uppercase font-mono">
                <Sparkles className="h-3 w-3 text-indigo-300 fill-indigo-300 animate-pulse" />
                <span>{currentSlide.subtitle}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-sans text-white leading-none">
                {currentSlide.title}
              </h1>

              <p className="text-sky-300/90 text-sm font-semibold tracking-wide uppercase font-mono">
                {currentSlide.highlight}
              </p>

              <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed line-clamp-3 font-normal">
                {currentSlide.description}
              </p>

              <div className="pt-4 flex items-center space-x-4">
                <button
                  onClick={() => navigate(`/product/${currentSlide.productId}`)}
                  className="rounded-full bg-white text-neutral-950 px-6 py-2.5 text-xs font-semibold shadow-md transition-all hover:bg-neutral-100 cursor-pointer"
                >
                  {currentSlide.btnText}
                </button>
                <span className="text-neutral-400 text-xs font-mono hidden sm:inline-block">
                  {currentSlide.tagline}
                </span>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-6 right-6 flex items-center space-x-2.5 z-10">
        <button
          onClick={handlePrev}
          className="flex h-8.5 w-8.5 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white hover:bg-black/45 hover:scale-105 transition-all text-sm cursor-pointer"
          aria-label="Previous slide"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          onClick={handleNext}
          className="flex h-8.5 w-8.5 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white hover:bg-black/45 hover:scale-105 transition-all text-sm cursor-pointer"
          aria-label="Next slide"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Slide Navigation Dots */}
      <div className="absolute bottom-6 left-6 md:left-12 flex space-x-2 z-10">
        {HERO_SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentIndex(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === currentIndex ? 'w-6 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

    </div>
  );
}
