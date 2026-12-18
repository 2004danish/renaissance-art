"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO, VENDOR_TYPES } from "../../constants/data";

export default function VendorsPage() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    category: VENDOR_TYPES[0],
    products: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `*Vendor Registration — Renaissance Art*`,
      `Contact Person: ${form.name}`,
      `Company: ${form.company}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email || "-"}`,
      `Category: ${form.category}`,
      `Products / Services: ${form.products}`,
    ].join("\n");
    window.open(
      `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="min-h-screen bg-[#F9F8F6] text-[#1A1A1A] pt-36 pb-28 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mb-16"
        >
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#8C857B] font-bold mb-5">
            Home / Vendors
          </p>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.08] tracking-tight mb-6">
            Partner with{" "}
            <span className="italic text-[#8C857B]">our execution network.</span>
          </h1>
          <p className="text-base text-[#1A1A1A]/70 font-light leading-relaxed">
            Great construction and interiors depend on reliable partners. We collaborate with material manufacturers, hardware dealers, stone suppliers, and specialized contractors across Nagpur and Central India.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-[#EFECE6] border border-[#1A1A1A]/10 space-y-5">
              <h2 className="font-serif text-2xl">What We Look For</h2>
              <ul className="space-y-4 text-sm text-[#1A1A1A]/75 font-light">
                <li className="flex gap-3">
                  <span className="text-[#C5A880] font-bold">01</span>
                  <span>Consistent material grade and verified brand warranties.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#C5A880] font-bold">02</span>
                  <span>Transparent trade pricing and timely delivery schedules.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#C5A880] font-bold">03</span>
                  <span>Responsive after-sales support for long-term client peace of mind.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-3xl border border-[#1A1A1A]/10">
            <h2 className="font-serif text-2xl mb-8">
              Vendor / Supplier Registration
            </h2>
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-2">
                    Contact Person *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full name"
                    className="w-full border-b border-[#1A1A1A]/20 py-3 text-sm bg-transparent focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-2">
                    Company / Brand Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Business name"
                    className="w-full border-b border-[#1A1A1A]/20 py-3 text-sm bg-transparent focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-2">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full border-b border-[#1A1A1A]/20 py-3 text-sm bg-transparent focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-2">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full border-b border-[#1A1A1A]/20 py-3 text-sm bg-white focus:outline-none focus:border-[#1A1A1A]"
                  >
                    {VENDOR_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-2">
                  Materials / Services Supplied *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.products}
                  onChange={(e) => setForm({ ...form, products: e.target.value })}
                  placeholder="Tell us about your products, brands dealt in, showroom location, or past project supply..."
                  className="w-full border-b border-[#1A1A1A]/20 py-3 text-sm bg-transparent focus:outline-none focus:border-[#1A1A1A] resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-3 bg-[#1A1A1A] text-white px-8 py-4 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-[#C5A880] transition-colors"
              >
                Register via WhatsApp <ArrowUpRight size={14} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}