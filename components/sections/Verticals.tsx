"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DESIGN_VERTICALS } from "../../constants/data";

export default function Verticals() {
  return (
    <section
      id="verticals"
      className="bg-[#F9F8F6] text-[#1A1A1A] py-28 md:py-36 px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="w-10 h-[1px] bg-[#1A1A1A]/30" />
              <span className="text-[10px] font-bold tracking-[0.35em] uppercase text-[#8C857B]">
                What We Do
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-6xl leading-[1.1] tracking-tight">
              Construction &amp; interiors{" "}
              <span className="italic text-[#8C857B]">crafted as one.</span>
            </h2>
          </motion.div>

          <Link
            href="/expertise"
            className="group inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase pb-2 border-b border-[#1A1A1A]/30 hover:border-[#1A1A1A] transition-colors"
          >
            Explore All Services
            <ArrowUpRight
              size={14}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-16">
          {DESIGN_VERTICALS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.85,
                delay: idx % 2 === 0 ? 0 : 0.15,
                ease: "easeOut",
              }}
              className="group flex flex-col"
            >
              <div className="relative w-full aspect-[16/11] rounded-2xl overflow-hidden bg-stone-200 mb-6">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                <span className="absolute top-5 left-5 bg-[#0a0a0a]/75 backdrop-blur-md text-white text-[10px] font-semibold tracking-[0.25em] px-3.5 py-1.5 rounded-full">
                  {item.id}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-4 mb-3">
                <h3 className="font-serif text-2xl md:text-3xl text-[#1A1A1A]">
                  {item.title}
                </h3>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-semibold shrink-0">
                  {item.subtitle}
                </span>
              </div>

              <p className="text-sm text-[#1A1A1A]/65 font-light leading-relaxed mb-5">
                {item.description}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 pt-5 border-t border-[#1A1A1A]/10 text-xs text-[#1A1A1A]/75">
                {item.deliverables.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="text-[#C5A880] mt-0.5">—</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}