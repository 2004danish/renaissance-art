"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#121212] flex items-center">
      
      {/* 1. THE FULL SCALE BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2600&auto=format&fit=crop"
          alt="Modern Minimalist Dark Architecture"
          fill
          priority
          className="object-cover object-center scale-100"
        />
        
        {/* Softer gradient: Darker at the bottom for text, completely clear at the top for the image */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0a0a0a]/90 via-[#0a0a0a]/40 to-transparent" />
      </div>

      {/* 2. THE MAIN IMMERSIVE CONTENT GRID */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex flex-col justify-end h-full pb-20 md:pb-24 lg:pb-32">
        
        {/* Text Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          {/* Eyebrow - Adds to the elegant editorial feel */}
          <div className="flex items-center gap-4 mb-6">
            <span className="w-8 h-[1px] bg-[#C5A880]" />
            <span className="text-[#C5A880] text-[9px] md:text-[10px] uppercase tracking-[0.4em] font-medium">
              Interior Architecture
            </span>
          </div>

          {/* Headline - Refined, Lighter Weight, Breathing Room */}
          <h1 className="font-sans text-4xl md:text-5xl lg:text-[4rem] font-normal text-white leading-[1.15] tracking-tight mb-8">
            Architectural grandeur <br className="hidden md:block" />
            grounded in <span className="text-[#C5A880] font-light italic pr-2">restraint.</span>
          </h1>

          {/* Clean, Delicate Subtext */}
          <p className="font-sans text-sm md:text-base text-white/70 max-w-lg font-light leading-[1.9] tracking-wide mb-10 md:mb-12">
            We design spaces that grow more beautiful with time. Natural materials, unfiltered light, and the quiet luxury of space.
          </p>

          {/* Refined, Minimalist Interactive Button */}
          <div className="flex flex-wrap gap-4 items-center">
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-6 border border-white/20 hover:border-white/50 bg-transparent px-8 py-4 rounded-full text-[10px] font-semibold tracking-[0.2em] uppercase transition-all duration-500"
            >
              <span className="text-white">Explore Projects</span>
              <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                →
              </span>
            </a>
          </div>

        </motion.div>
      </div>

      {/* 3. VERTICAL DECORATORS & BOTTOM HUD */}
      
      <div className="absolute left-6 md:left-12 bottom-12 hidden md:flex flex-col items-center gap-4 z-20">
        <span className="text-[9px] tracking-[0.4em] text-white/40 uppercase [writing-mode:vertical-lr] font-medium">
          01 / SCROLL
        </span>
        <div className="w-[1px] h-12 bg-white/10" />
      </div>

      <div className="absolute right-6 md:right-12 bottom-12 hidden md:flex items-center gap-6 z-20 text-[9px] font-medium tracking-[0.3em] text-white/40 uppercase">
        <button className="hover:text-white transition-colors">&lt; Prev</button>
        <span className="text-white/20">/</span>
        <button className="hover:text-white transition-colors">Next &gt;</button>
      </div>

    </section>
  );
}