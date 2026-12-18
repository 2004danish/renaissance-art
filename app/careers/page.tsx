"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO, CAREER_ROLES } from "../../constants/data";

export default function CareersPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: CAREER_ROLES[0],
    portfolio: "",
    note: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `*Job Application — Renaissance Art*`,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Role: ${form.role}`,
      `Portfolio / Resume: ${form.portfolio || "Will share directly"}`,
      `Note: ${form.note || "-"}`,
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
            Home / Careers
          </p>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.08] tracking-tight mb-6">
            Build spaces with{" "}
            <span className="italic text-[#8C857B]">our studio.</span>
          </h1>
          <p className="text-base text-[#1A1A1A]/70 font-light leading-relaxed">
            We are always looking for architects, interior designers, 3D visualizers, and site supervisors in Nagpur who care deeply about proportion, detailing, and clean execution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-[#EFECE6] border border-[#1A1A1A]/10">
              <h2 className="font-serif text-2xl mb-6">Roles We Hire For</h2>
              <ul className="space-y-4">
                {CAREER_ROLES.filter((r) => r !== "Other").map((role) => (
                  <li
                    key={role}
                    className="flex items-center justify-between pb-3 border-b border-[#1A1A1A]/10 text-sm"
                  >
                    <span>{role}</span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-semibold">
                      Nagpur
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-3xl border border-[#1A1A1A]/10">
            <h2 className="font-serif text-2xl mb-8">Apply to Join the Team</h2>
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-2">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full border-b border-[#1A1A1A]/20 py-3 text-sm bg-transparent focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-2">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full border-b border-[#1A1A1A]/20 py-3 text-sm bg-transparent focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-2">
                    Role Applied For
                  </label>
                  <select
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="w-full border-b border-[#1A1A1A]/20 py-3 text-sm bg-white focus:outline-none focus:border-[#1A1A1A]"
                  >
                    {CAREER_ROLES.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-2">
                  Portfolio / Resume Link (Drive, Behance, LinkedIn)
                </label>
                <input
                  type="url"
                  value={form.portfolio}
                  onChange={(e) =>
                    setForm({ ...form, portfolio: e.target.value })
                  }
                  placeholder="https://..."
                  className="w-full border-b border-[#1A1A1A]/20 py-3 text-sm bg-transparent focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-2">
                  Brief Introduction &amp; Experience
                </label>
                <textarea
                  rows={4}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="Share your years of experience, software proficiency, and availability..."
                  className="w-full border-b border-[#1A1A1A]/20 py-3 text-sm bg-transparent focus:outline-none focus:border-[#1A1A1A] resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-3 bg-[#1A1A1A] text-white px-8 py-4 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-[#C5A880] transition-colors"
              >
                Continue on WhatsApp <ArrowUpRight size={14} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}