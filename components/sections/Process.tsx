
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROCESS_STEPS, BUSINESS_INFO } from "../../constants/data";

export default function Process() {
  return (
    <section className="bg-[#EFECE6] text-[#1A1A1A] py-28 md:py-36 px-6 md:px-12 lg:px-24 border-t border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-20 items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-5">
              <span className="w-10 h-[1px] bg-[#1A1A1A]/30" />
              <span className="text-[10px] font-bold tracking-[0.35em] uppercase text-[#8C857B]">
                How We Work
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-6xl leading-[1.1] tracking-tight">
              A clear five-step{" "}
              <span className="italic text-[#8C857B]">turnkey journey.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#1A1A1A]/65 font-light leading-relaxed max-w-md lg:ml-auto">
              From your first site walkthrough in Nagpur to handing over the keys, every milestone is documented, transparent, and supervised.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-20">
          {PROCESS_STEPS.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
              className="bg-[#F9F8F6] p-7 rounded-2xl border border-[#1A1A1A]/5 flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold tracking-[0.25em] text-[#C5A880] block mb-6">
                  {item.step}
                </span>
                <h3 className="font-serif text-xl text-[#1A1A1A] mb-3">
                  {item.title}
                </h3>
                <p className="text-xs text-[#1A1A1A]/65 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-[#121212] text-white rounded-3xl p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[#C5A880] text-xs">★★★★★</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60 font-semibold">
                {BUSINESS_INFO.rating} Rated · {BUSINESS_INFO.reviewCount}+ Verified Google Reviews
              </span>
            </div>
            <h3 className="font-serif text-2xl md:text-3xl font-light">
              Planning a home, office, or renovation in Nagpur?
            </h3>
          </div>

          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-white text-[#121212] px-7 py-4 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-[#C5A880] hover:text-white transition-colors duration-300"
            >
              Book Consultation
              <ArrowUpRight size={14} />
            </Link>
            <a
              href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
                "Hello Renaissance Art, I would like to discuss a construction / interior design project."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-white/20 text-white px-7 py-4 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase hover:border-[#C5A880] hover:text-[#C5A880] transition-colors duration-300"
            >
              WhatsApp Studio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}