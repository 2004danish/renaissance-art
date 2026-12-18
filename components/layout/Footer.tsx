"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BUSINESS_INFO, NAV_LINKS } from "../../constants/data";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

export default function Footer() {
  return (
    <footer className="bg-[#121212] pt-24 pb-8 border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        {/* Top CTA */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8"
        >
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-4 tracking-tight">
              {BUSINESS_INFO.shortName}.
            </h2>
            <p className="text-white/50 text-sm max-w-sm font-light leading-relaxed">
              Turnkey construction and interior design in Nagpur—built on craft, proportion, and disciplined execution.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 text-[#F9F8F6] text-[10px] font-bold tracking-[0.2em] uppercase pb-2 border-b border-white/20 hover:border-[#C5A880] hover:text-[#C5A880] transition-colors duration-500"
          >
            Start a Project
            <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500 text-sm">
              ↗
            </span>
          </Link>
        </motion.div>

        {/* 4-Column Main Grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16 border-t border-white/10 pt-16"
        >
          {/* Column 1: Location */}
          <motion.div variants={fadeInUp}>
            <h4 className="text-[9px] uppercase tracking-[0.2em] text-[#C5A880] font-bold mb-6">
              Location
            </h4>
            <p className="text-white/70 text-sm font-light leading-loose">
              {BUSINESS_INFO.address}
            </p>
            <p className="text-white/40 text-xs font-light mt-3">
              {BUSINESS_INFO.hours}
            </p>
          </motion.div>

          {/* Column 2: Contact */}
          <motion.div variants={fadeInUp}>
            <h4 className="text-[9px] uppercase tracking-[0.2em] text-[#C5A880] font-bold mb-6">
              Contact
            </h4>
            <div className="flex flex-col gap-4 text-white/70 text-sm font-light">
              <a
                href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                className="hover:text-white transition-colors duration-300"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="hover:text-white transition-colors duration-300"
              >
                {BUSINESS_INFO.email}
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
                  "Hello Renaissance Art, I would like to discuss a project."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C5A880] transition-colors duration-300"
              >
                WhatsApp Studio ↗
              </a>
            </div>
          </motion.div>

          {/* Column 3: Navigation */}
          <motion.div variants={fadeInUp}>
            <h4 className="text-[9px] uppercase tracking-[0.2em] text-[#C5A880] font-bold mb-6">
              Explore
            </h4>
            <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-white/70 text-sm font-light">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-white transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Column 4: Verified Google Profile */}
          <motion.div variants={fadeInUp}>
            <h4 className="text-[9px] uppercase tracking-[0.2em] text-[#C5A880] font-bold mb-6">
              Client Feedback
            </h4>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#C5A880] text-sm transform group-hover:scale-110 transition-transform duration-500 origin-left">
                  ★★★★★
                </span>
                <span className="text-white text-sm font-bold">
                  {BUSINESS_INFO.rating}
                </span>
              </div>
              <p className="text-white/50 text-xs font-light mb-4 group-hover:text-white/80 transition-colors duration-300">
                Rated {BUSINESS_INFO.rating} across {BUSINESS_INFO.reviewCount} Google reviews
              </p>
              <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-white/70 group-hover:text-[#C5A880] transition-colors duration-300 flex items-center gap-2">
                View Profile{" "}
                <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500">
                  ↗
                </span>
              </span>
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom Copyright Row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-white/30 text-[9px] uppercase tracking-[0.2em]"
        >
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name.toUpperCase()}.
          </p>
          <p className="mt-4 md:mt-0">NAGPUR, INDIA</p>
        </motion.div>
      </div>
    </footer>
  );
}