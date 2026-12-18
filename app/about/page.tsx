"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO, STUDIO_PILLARS } from "../../constants/data";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F9F8F6] text-[#1A1A1A]">
      <section className="pt-36 pb-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#8C857B] font-bold mb-5">
            Home / About Studio
          </p>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.08] tracking-tight mb-8">
            Built on craft,{" "}
            <span className="italic text-[#8C857B]">defined by restraint.</span>
          </h1>
          <p className="text-base text-[#1A1A1A]/70 font-light leading-relaxed max-w-2xl">
            Renaissance Art Construction &amp; Interior is a full-service architectural construction and interior design studio in Nagpur. We unite structural engineering with warm, timeless interior spaces under one accountable team.
          </p>
        </motion.div>
      </section>

      <section className="py-20 px-6 md:px-12 lg:px-24 bg-[#EFECE6] border-y border-[#1A1A1A]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-200">
            <Image
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop"
              alt="Renaissance Art Interior Aesthetic"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#8C857B] font-bold block">
              Our Philosophy
            </span>
            <h2 className="font-serif text-3xl md:text-4xl leading-snug">
              Spaces that feel calm on day one—and hold up ten years later.
            </h2>
            <p className="text-sm text-[#1A1A1A]/70 font-light leading-relaxed">
              Great architecture starts long before paint and furniture. It begins with natural daylight, clean movement, concealed storage, and structural precision. Because we manage both civil construction and interior execution, every detail aligns seamlessly from blueprint to handover.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#1A1A1A]/10">
              <div>
                <p className="font-serif text-3xl text-[#1A1A1A]">
                  {BUSINESS_INFO.rating}★
                </p>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[#8C857B] font-semibold mt-1">
                  Google Rating
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#1A1A1A]">
                  {BUSINESS_INFO.reviewCount}+
                </p>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[#8C857B] font-semibold mt-1">
                  Client Reviews
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#1A1A1A]">100%</p>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[#8C857B] font-semibold mt-1">
                  Turnkey Focus
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <div className="mb-14 max-w-2xl">
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#8C857B] font-bold block mb-3">
            Why Homeowners &amp; Businesses Trust Us
          </span>
          <h2 className="font-serif text-4xl md:text-5xl">
            Three principles behind every handover.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {STUDIO_PILLARS.map((pillar) => (
            <div
              key={pillar.num}
              className="p-8 rounded-2xl bg-white border border-[#1A1A1A]/10"
            >
              <span className="text-[#C5A880] text-xs font-bold tracking-[0.25em] block mb-5">
                {pillar.num}
              </span>
              <h3 className="font-serif text-2xl mb-3">{pillar.title}</h3>
              <p className="text-sm text-[#1A1A1A]/65 font-light leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="p-8 md:p-12 rounded-3xl bg-[#EFECE6] border border-[#1A1A1A]/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h3 className="font-serif text-2xl md:text-3xl mb-2">
              Ready to walk us through your space?
            </h3>
            <p className="text-sm text-[#1A1A1A]/65 font-light">
              Visit our Neta Ji Nagar studio in Nagpur or schedule an on-site consultation.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#1A1A1A] text-white px-7 py-4 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-[#C5A880] transition-colors shrink-0"
          >
            Book Consultation <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>
    </main>
  );
}