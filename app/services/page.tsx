"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  DESIGN_VERTICALS,
  EIGHT_CAPABILITIES,
  PROCESS_STEPS,
} from "../../constants/data";

export default function ServicesPage() {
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
            Home / Services
          </p>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.08] tracking-tight mb-8">
            Complete construction &amp;{" "}
            <span className="italic text-[#8C857B]">interior solutions.</span>
          </h1>
          <p className="text-base text-[#1A1A1A]/70 font-light leading-relaxed max-w-2xl">
            From bare plots and civil renovations to modular kitchens, custom woodwork, and commercial build-outs—every discipline coordinated under one studio.
          </p>
        </motion.div>
      </section>

      <section className="py-20 px-6 md:px-12 lg:px-24 bg-white border-y border-[#1A1A1A]/10">
        <div className="max-w-7xl mx-auto space-y-24">
          {DESIGN_VERTICALS.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div
                className={`lg:col-span-7 relative aspect-[16/11] rounded-2xl overflow-hidden bg-stone-200 ${
                  index % 2 !== 0 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover hover:scale-105 transition-transform duration-1000 ease-out"
                />
              </div>

              <div
                className={`lg:col-span-5 ${
                  index % 2 !== 0 ? "lg:order-1" : ""
                }`}
              >
                <span className="text-[#8C857B] text-[10px] font-bold tracking-[0.25em] uppercase block mb-3">
                  {service.id} · {service.subtitle}
                </span>
                <h2 className="font-serif text-3xl md:text-5xl mb-5">
                  {service.title}
                </h2>
                <p className="text-sm text-[#1A1A1A]/65 font-light leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-2.5 mb-8 border-t border-[#1A1A1A]/10 pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-xs md:text-sm text-[#1A1A1A]/80"
                    >
                      <span className="text-[#C5A880]">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 bg-[#1A1A1A] text-white px-7 py-3.5 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-[#C5A880] transition-colors"
                >
                  Request a Quote <ArrowUpRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#F9F8F6]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 max-w-2xl">
            <span className="text-[#8C857B] text-[10px] uppercase tracking-[0.35em] font-bold block mb-3">
              Eight Ways We Shape Space
            </span>
            <h2 className="font-serif text-4xl md:text-5xl">
              Specialized capabilities.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {EIGHT_CAPABILITIES.map((cap) => (
              <div
                key={cap.id}
                className="p-7 rounded-2xl bg-white border border-[#1A1A1A]/10 hover:border-[#C5A880] transition-colors"
              >
                <span className="text-[#C5A880] text-[10px] font-bold tracking-[0.25em] block mb-5">
                  {cap.id}
                </span>
                <h3 className="font-serif text-xl mb-3">{cap.title}</h3>
                <p className="text-xs text-[#1A1A1A]/65 font-light leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#EFECE6] border-t border-[#1A1A1A]/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-14">
            <div>
              <span className="text-[#8C857B] text-[10px] font-bold tracking-[0.35em] uppercase block mb-3">
                Execution Roadmap
              </span>
              <h2 className="font-serif text-3xl md:text-5xl">
                How every project moves forward.
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase border-b border-[#1A1A1A] pb-1.5"
            >
              Book Consultation <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {PROCESS_STEPS.map((s) => (
              <div
                key={s.step}
                className="bg-[#F9F8F6] p-6 rounded-2xl border border-[#1A1A1A]/10"
              >
                <span className="text-[#C5A880] text-[10px] font-bold tracking-[0.25em] block mb-4">
                  {s.step}
                </span>
                <h3 className="font-serif text-lg mb-2">{s.title}</h3>
                <p className="text-xs text-[#1A1A1A]/65 font-light leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}