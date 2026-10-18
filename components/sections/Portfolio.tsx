"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FEATURED_PROJECTS } from "../../constants/data";

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 px-6 lg:px-16 max-w-[100rem] mx-auto bg-[#F9F8F6]">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-[1px] bg-[#1A1A1A]/30" />
            <span className="text-[#1A1A1A] text-[10px] md:text-xs font-semibold tracking-widest uppercase">
              Selected Works
            </span>
          </div>
          {/* Title */}
          <h2 className="font-serif text-5xl md:text-6xl text-[#1A1A1A] leading-[1.1] tracking-tight">
            A curation of <br className="hidden md:block" />
            <span className="italic text-[#8C857B]">purposeful</span> spaces.
          </h2>
        </motion.div>
        
        {/* Link */}
        <motion.a 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          href="#" 
          className="group inline-flex items-center gap-3 text-[#1A1A1A] text-xs font-semibold tracking-[0.2em] uppercase pb-2 border-b border-[#1A1A1A]/30 hover:border-[#1A1A1A] transition-colors"
        >
          View Full Archive
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </motion.a>
      </div>

      {/* ASYMMETRICAL STAGGERED GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-16 gap-y-20">
        {FEATURED_PROJECTS.map((project, index) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index % 2 === 0 ? 0 : 0.2 }}
            /* Pushes the right column down on desktop for a staggered look */
            className={`group cursor-pointer flex flex-col ${index % 2 !== 0 ? 'md:mt-32' : ''}`}
          >
            {/* Image Container - Enforced Aspect Ratio & Rounded Corners */}
            <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl lg:rounded-[2rem] bg-stone-200 mb-6 shadow-sm">
              <Image 
                src={project.image}
                alt={project.title} 
                fill 
                className="object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
              />
              {/* Premium Glassmorphism Hover Overlay */}
              <div className="absolute inset-0 bg-[#1A1A1A]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="bg-[#F9F8F6] text-[#1A1A1A] px-8 py-4 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase translate-y-4 group-hover:translate-y-0 transition-all duration-500 ease-out">
                  View Project
                </div>
              </div>
            </div>

            {/* Typography / Meta Information */}
            <div className="flex justify-between items-start px-2">
              <div>
                <h3 className="font-serif text-3xl md:text-4xl text-[#1A1A1A] mb-3 group-hover:text-[#8C857B] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-[#1A1A1A]/50 text-[10px] md:text-xs tracking-widest uppercase font-semibold">
                  {project.category}
                </p>
              </div>
              {/* Subtle design studio accent */}
              <span className="text-[#1A1A1A]/30 text-sm font-serif italic mt-1">
                '26
              </span>
            </div>
          </motion.div>
        ))}
      </div>
      
    </section>
  );
}