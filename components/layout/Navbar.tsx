"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, BUSINESS_INFO } from "../../constants/data";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";
  const useLightBar = !isHome || isScrolled;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed w-full top-0 z-50 transition-all duration-500 ${
          useLightBar && !mobileOpen
            ? "bg-[#F9F8F6]/90 backdrop-blur-xl border-b border-[#1A1A1A]/10 py-4 shadow-xs"
            : "bg-gradient-to-b from-[#0a0a0a]/75 to-transparent border-b border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 flex justify-between items-center gap-6">
          {/* Logo */}
          <Link
            href="/"
            className={`font-serif text-xl md:text-2xl tracking-widest shrink-0 transition-colors duration-300 ${
              useLightBar && !mobileOpen ? "text-[#1A1A1A]" : "text-white"
            }`}
          >
            RENAISSANCE
            <span className="text-[#C5A880] italic ml-1 font-light">Art</span>
          </Link>

          {/* Desktop Links */}
          <div
            className={`hidden lg:flex items-center space-x-8 text-[10px] font-bold tracking-[0.2em] uppercase transition-colors duration-300 ${
              useLightBar ? "text-[#1A1A1A]/65" : "text-white/75"
            }`}
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative py-2 transition-colors duration-300 group ${
                    useLightBar
                      ? isActive
                        ? "text-[#1A1A1A]"
                        : "hover:text-[#1A1A1A]"
                      : isActive
                        ? "text-white"
                        : "hover:text-white"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    } ${useLightBar ? "bg-[#1A1A1A]" : "bg-[#C5A880]"}`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden lg:block shrink-0">
            <Link
              href="/contact"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[10px] font-bold tracking-[0.18em] uppercase transition-all duration-300 ${
                useLightBar
                  ? "bg-[#1A1A1A] text-white hover:bg-[#C5A880]"
                  : "bg-white text-[#1A1A1A] hover:bg-[#C5A880] hover:text-white"
              }`}
            >
              Book Consultation
              <ArrowUpRight size={13} />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden p-2 transition-colors duration-300 ${
              useLightBar && !mobileOpen ? "text-[#1A1A1A]" : "text-white"
            }`}
          >
            {mobileOpen ? (
              <X size={24} strokeWidth={1.5} />
            ) : (
              <Menu size={24} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Light Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#F9F8F6] text-[#1A1A1A] flex flex-col justify-between px-8 pt-28 pb-10 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`font-serif text-3xl tracking-tight ${
                    pathname === link.href
                      ? "text-[#8C857B] italic"
                      : "text-[#1A1A1A]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="space-y-5 border-t border-[#1A1A1A]/10 pt-6">
              <div className="text-xs text-[#1A1A1A]/65 space-y-1">
                <p>{BUSINESS_INFO.phoneDisplay}</p>
                <p>{BUSINESS_INFO.email}</p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3.5 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase"
              >
                Book Consultation
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}