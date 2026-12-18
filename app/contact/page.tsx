"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Phone, Clock, Mail, Plus, Minus } from "lucide-react";
import { BUSINESS_INFO, FAQS } from "../../constants/data";

const PROJECT_TYPES = [
  "Residential Interior",
  "Turnkey Construction",
  "Modular Kitchen",
  "Home Renovation",
  "Commercial / Office",
  "Hospitality / Café",
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    projectType: "Residential Interior",
    location: "",
    details: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `*New Project Inquiry — Renaissance Art*`,
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Project Type: ${formData.projectType}`,
      `Site Location: ${formData.location || "Nagpur"}`,
      `Details: ${formData.details || "Looking to book a consultation."}`,
    ].join("\n");

    window.open(
      `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="min-h-screen bg-[#F9F8F6] text-[#1A1A1A] pt-36 pb-28 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mb-16"
        >
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#8C857B] font-bold mb-5">
            Home / Contact
          </p>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.08] tracking-tight mb-6">
            Let&apos;s plan your{" "}
            <span className="italic text-[#8C857B]">next space.</span>
          </h1>
          <p className="text-base text-[#1A1A1A]/70 font-light max-w-xl leading-relaxed">
            Tell us about your plot, home, or commercial space and timeline. Our Nagpur studio will connect with you directly to schedule a site visit or consultation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
          {/* Left: Info Card */}
          <div className="lg:col-span-5">
            <div className="p-8 md:p-10 rounded-3xl bg-[#EFECE6] border border-[#1A1A1A]/10 space-y-8">
              <div className="flex items-start gap-4">
                <MapPin size={18} className="text-[#8C857B] mt-1 shrink-0" />
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-1.5">
                    Studio Address
                  </h3>
                  <p className="text-sm text-[#1A1A1A]/80 font-light leading-relaxed">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone size={18} className="text-[#8C857B] mt-1 shrink-0" />
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-1.5">
                    Telephone / WhatsApp
                  </h3>
                  <a
                    href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                    className="text-sm text-[#1A1A1A]/80 hover:text-[#1A1A1A]"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail size={18} className="text-[#8C857B] mt-1 shrink-0" />
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-1.5">
                    Email
                  </h3>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="text-sm text-[#1A1A1A]/80 hover:text-[#1A1A1A]"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock size={18} className="text-[#8C857B] mt-1 shrink-0" />
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-1.5">
                    Studio Hours
                  </h3>
                  <p className="text-sm text-[#1A1A1A]/80 font-light">
                    {BUSINESS_INFO.hours}
                  </p>
                </div>
              </div>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between pt-6 border-t border-[#1A1A1A]/10 text-[10px] font-bold tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-[#8C857B] transition-colors"
              >
                <span>
                  ★★★★★ {BUSINESS_INFO.rating} ({BUSINESS_INFO.reviewCount} Google Reviews)
                </span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* Right: WhatsApp Form */}
          <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-3xl border border-[#1A1A1A]/10">
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-2">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Your name"
                    className="w-full border-b border-[#1A1A1A]/20 py-3 text-sm bg-transparent focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-2">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+91 98XXX XXXXX"
                    className="w-full border-b border-[#1A1A1A]/20 py-3 text-sm bg-transparent focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-2">
                    Project Type
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) =>
                      setFormData({ ...formData, projectType: e.target.value })
                    }
                    className="w-full border-b border-[#1A1A1A]/20 py-3 text-sm bg-white focus:outline-none focus:border-[#1A1A1A]"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-2">
                    Site Area / Locality
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    placeholder="e.g., Civil Lines, Manish Nagar, Wardha Rd"
                    className="w-full border-b border-[#1A1A1A]/20 py-3 text-sm bg-transparent focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-2">
                  Project Details
                </label>
                <textarea
                  rows={4}
                  value={formData.details}
                  onChange={(e) =>
                    setFormData({ ...formData, details: e.target.value })
                  }
                  placeholder="Share plot size / BHK, target timeline, or specific requirements..."
                  className="w-full border-b border-[#1A1A1A]/20 py-3 text-sm bg-transparent focus:outline-none focus:border-[#1A1A1A] resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-3 bg-[#1A1A1A] text-white px-9 py-4 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-[#C5A880] transition-colors"
              >
                Continue on WhatsApp <ArrowUpRight size={15} />
              </button>
            </form>
          </div>
        </div>

        {/* FAQ Section */}
        <section className="max-w-4xl pt-12 border-t border-[#1A1A1A]/10">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#8C857B] font-bold mb-3">
            Frequently Asked Questions
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-10">
            Answers to what matters most.
          </h2>

          <div className="divide-y divide-[#1A1A1A]/10 border-y border-[#1A1A1A]/10">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex justify-between items-center gap-6 text-left"
                  >
                    <span className="font-serif text-lg md:text-xl">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <Minus size={18} className="text-[#8C857B] shrink-0" />
                    ) : (
                      <Plus size={18} className="text-[#8C857B] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-[#1A1A1A]/70 font-light leading-relaxed pr-8">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}