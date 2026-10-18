"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { NAV_LINKS } from "../../constants/data";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Listen for scroll events to change the navbar style dynamically
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-[#F9F8F6]/95 backdrop-blur-md border-b border-[#1A1A1A]/10 py-4" 
          : "bg-gradient-to-b from-black/60 to-transparent border-b border-white/10 py-6 md:py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        
        {/* Dynamic Logo */}
        <Link 
          href="/" 
          className={`font-serif text-2xl tracking-wider transition-colors duration-500 ${
            isScrolled ? "text-[#1A1A1A]" : "text-white"
          }`}
        >
          RENAISSANCE<span className="text-[#C5A880] italic">Art</span>
        </Link>

        {/* Dynamic Desktop Links */}
        <div className={`hidden md:flex space-x-10 text-[10px] font-bold tracking-[0.2em] uppercase transition-colors duration-500 ${
          isScrolled ? "text-[#1A1A1A]/60" : "text-white/70"
        }`}>
          {NAV_LINKS.map((link) => (
            <Link 
              key={link.label} 
              href={link.href} 
              className={`transition-colors duration-300 ${
                isScrolled ? "hover:text-[#1A1A1A]" : "hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Dynamic Mobile Menu Icon */}
        <button className={`md:hidden transition-colors duration-500 ${
          isScrolled ? "text-[#1A1A1A]" : "text-white"
        }`}>
          <Menu size={24} />
        </button>
      </div>
    </motion.nav>
  );
}