"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { JOURNAL_POSTS } from "../../constants/data";

const CATEGORIES = [
  "All",
  "Construction",
  "Kitchen",
  "Guides",
  "Renovation",
  "Process",
  "Hospitality",
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activePost, setActivePost] = useState<(typeof JOURNAL_POSTS)[number] | null>(
    null
  );

  const filteredPosts =
    selectedCategory === "All"
      ? JOURNAL_POSTS
      : JOURNAL_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <main className="min-h-screen bg-[#F9F8F6] text-[#1A1A1A] pt-36 pb-28 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mb-14"
        >
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#8C857B] font-bold mb-5">
            Home / Design Journal
          </p>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.08] tracking-tight mb-6">
            Notes from{" "}
            <span className="italic text-[#8C857B]">the studio.</span>
          </h1>
          <p className="text-base text-[#1A1A1A]/70 font-light leading-relaxed">
            Practical guides on turnkey construction, modular kitchens, home renovations, and material selection for Nagpur homeowners and founders.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2.5 mb-14">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${
                selectedCategory === cat
                  ? "bg-[#1A1A1A] text-white"
                  : "bg-white text-[#1A1A1A]/70 border border-[#1A1A1A]/10 hover:border-[#1A1A1A]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              onClick={() => setActivePost(post)}
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-[#1A1A1A]/10 flex flex-col justify-between hover:shadow-lg transition-shadow"
            >
              <div>
                <div className="relative aspect-[16/10] bg-stone-200 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-7">
                  <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#8C857B] font-bold mb-3">
                    <span>{post.category}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="font-serif text-2xl leading-snug mb-3 group-hover:text-[#8C857B] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-xs text-[#1A1A1A]/65 font-light leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-7 pb-6 pt-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] border-t border-[#1A1A1A]/5">
                <span>Read Article</span>
                <ArrowUpRight size={14} />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          onClick={() => setActivePost(null)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#F9F8F6] text-[#1A1A1A] max-w-3xl w-full max-h-[88vh] overflow-y-auto rounded-3xl p-7 md:p-12 shadow-2xl"
          >
            <div className="flex justify-between items-start gap-6 mb-6">
              <div className="text-[10px] uppercase tracking-[0.25em] text-[#8C857B] font-bold">
                {activePost.category} · {activePost.date} · {activePost.readTime}
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="p-2 rounded-full border border-[#1A1A1A]/15 hover:bg-[#1A1A1A] hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-6">
              {activePost.title}
            </h2>

            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-8 bg-stone-200">
              <Image
                src={activePost.image}
                alt={activePost.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>

            <div className="space-y-5 text-sm md:text-base text-[#1A1A1A]/80 font-light leading-relaxed mb-10">
              {activePost.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-[#1A1A1A]/10 flex justify-between items-center">
              <span className="text-xs text-[#8C857B]">
                Planning a similar project in Nagpur?
              </span>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#C5A880] transition-colors"
              >
                Discuss Your Project <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}