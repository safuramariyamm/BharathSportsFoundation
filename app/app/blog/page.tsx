"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, ArrowRight, Clock, Calendar, ChevronRight, TrendingUp, ArrowUpRight } from "lucide-react";
import { FadeUp, SectionLabel } from "@/components/ui";

const categories = ["All", "Athlete Stories", "Coaching", "Nutrition", "Events", "Policy", "Partnerships"];

const articles = [
  { title: "How Grassroots Sports Programs Are Changing Rural India", cat: "Athlete Stories", date: "Jan 15, 2026", readTime: "6 min", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=500&fit=crop", excerpt: "Across villages in Haryana and Odisha, young athletes are discovering their potential through BSF's talent identification camps.", featured: true },
  { title: "Nutrition Secrets of India's Elite Athletes", cat: "Nutrition", date: "Jan 10, 2026", readTime: "5 min", img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop", excerpt: "What do national-level wrestlers and sprinters eat? Our nutrition experts break down meal plans for peak athletic performance." },
  { title: "Building Mental Resilience: Lessons from Champions", cat: "Coaching", date: "Jan 5, 2026", readTime: "8 min", img: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&h=400&fit=crop", excerpt: "Mental toughness is the differentiator between good athletes and great ones. Here's what our coaches teach." },
  { title: "BSF Annual Sports Meet 2026: Highlights", cat: "Events", date: "Dec 28, 2025", readTime: "4 min", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop", excerpt: "Over 2,000 athletes from 18 states gathered in Delhi for the biggest BSF event of the year." },
  { title: "Corporate Sports Partnerships: A Model That Works", cat: "Partnerships", date: "Dec 20, 2025", readTime: "7 min", img: "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=600&h=400&fit=crop", excerpt: "How Tata, Infosys, and other Indian corporates are transforming grassroots sports through strategic philanthropy." },
  { title: "India's Sports Policy Landscape in 2025", cat: "Policy", date: "Dec 15, 2025", readTime: "9 min", img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop", excerpt: "A deep analysis of government sports policies and what they mean for athletes and organisations like BSF." },
];

const trending = articles.slice(1, 4);

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const featured = articles.find((a) => a.featured);
  const filtered = articles.filter((a) => {
    const matchCat = activeCategory === "All" || a.cat === activeCategory;
    const matchSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) || a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch && !a.featured;
  });

  return (
    <>
      {/* HERO — magazine-style full bleed */}
      <section className="relative min-h-[85vh] flex items-end bg-navy overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1600&h=900&fit=crop"
          alt="Athletes in action"
          fill
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/70 to-navy/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-lime to-transparent opacity-60" />
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <SectionLabel>Stories & Insights</SectionLabel>
            <h1 className="font-syne font-bold text-5xl sm:text-6xl lg:text-7xl text-white mt-6 mb-6 leading-tight">
              <span className="block text-5xl sm:text-6xl lg:text-7xl">Building</span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl text-gradient">Champions</span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl">Through Stories</span>
            </h1>
            <div className="w-16 h-0.5 bg-lime mb-6" />
            <p className="text-white/60 text-lg max-w-xl leading-relaxed mb-10">
              Athlete journeys, coaching wisdom, nutrition insights, and the latest from Bharat Sports Foundation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SEARCH + FILTERS */}
      <section className="py-8 bg-white sticky top-16 z-30 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                  activeCategory === cat ? "bg-navy text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN CONTENT — editorial grid */}
      <section className="py-16 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Articles — masonry-ish grid */}
            <div className="lg:col-span-2">
              {filtered.length === 0 ? (
                <div className="text-center py-16 text-gray-400">No articles found matching your search.</div>
              ) : (
                <div className="space-y-8">
                  {/* First article large */}
                  {filtered[0] && (
                    <FadeUp>
                      <div className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-gray-100 hover:shadow-xl transition-all duration-400 hover:-translate-y-1">
                        <div className="aspect-[16/7] relative overflow-hidden">
                          <Image src={filtered[0].img} alt={filtered[0].title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute top-4 left-4">
                            <span className="px-3 py-1 bg-white/90 text-navy text-xs font-bold rounded-full">{filtered[0].cat}</span>
                          </div>
                        </div>
                        <div className="p-7">
                          <h3 className="font-syne font-bold text-navy text-2xl leading-tight mb-3 group-hover:text-lime transition-colors">{filtered[0].title}</h3>
                          <p className="text-gray-500 text-sm leading-relaxed mb-5">{filtered[0].excerpt}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-gray-400 text-xs">
                              <span className="flex items-center gap-1"><Calendar size={12} />{filtered[0].date}</span>
                              <span className="flex items-center gap-1"><Clock size={12} />{filtered[0].readTime} read</span>
                            </div>
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-navy group-hover:text-lime transition-colors">
                              Read <ArrowUpRight size={14} />
                            </span>
                          </div>
                        </div>
                      </div>
                    </FadeUp>
                  )}

                  {/* Rest in 2-col grid */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    {filtered.slice(1).map((article, i) => (
                      <FadeUp key={article.title} delay={i * 0.08}>
                        <div className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                          <div className="aspect-[4/3] relative overflow-hidden">
                            <Image src={article.img} alt={article.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute top-3 left-3">
                              <span className="px-2 py-1 bg-white/90 text-navy text-xs font-bold rounded-lg">{article.cat}</span>
                            </div>
                          </div>
                          <div className="p-5 flex-1 flex flex-col">
                            <h3 className="font-syne font-bold text-navy text-base leading-snug mb-2 group-hover:text-lime transition-colors line-clamp-2">{article.title}</h3>
                            <p className="text-gray-500 text-xs leading-relaxed mb-4 flex-1 line-clamp-2">{article.excerpt}</p>
                            <div className="flex items-center justify-between text-gray-400 text-xs">
                              <span className="flex items-center gap-1"><Calendar size={11} />{article.date}</span>
                              <span className="flex items-center gap-1"><Clock size={11} />{article.readTime}</span>
                            </div>
                          </div>
                        </div>
                      </FadeUp>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <FadeUp delay={0.2}>
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <TrendingUp size={16} className="text-lime" />
                    <h3 className="font-syne font-bold text-navy">Trending Now</h3>
                  </div>
                  <div className="space-y-5">
                    {trending.map((article, i) => (
                      <div key={article.title} className="flex gap-4 group cursor-pointer">
                        <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                          <Image src={article.img} alt={article.title} fill className="object-cover group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-navy group-hover:text-lime transition-colors leading-snug line-clamp-2 mb-1">{article.title}</p>
                          <span className="text-xs text-gray-400 flex items-center gap-1"><Clock size={10} />{article.readTime}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>

              {/* Newsletter */}
              <FadeUp delay={0.3} id="newsletter">
                <div className="relative bg-navy rounded-2xl p-6 overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-lime/10 rounded-full -translate-y-16 translate-x-16" />
                  <h3 className="font-syne font-bold text-white text-xl mb-2 relative z-10">Stay Informed</h3>
                  <p className="text-white/50 text-sm mb-5 relative z-10">Weekly sports stories, program updates, and athlete spotlights.</p>
                  <input type="email" placeholder="Enter your email" className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/10 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-lime/50 mb-3 relative z-10" />
                  <button className="w-full py-2.5 bg-lime hover:bg-lime-dark text-navy font-bold text-sm rounded-xl transition-all duration-200 relative z-10">
                    Subscribe Free
                  </button>
                </div>
              </FadeUp>

              {/* Categories */}
              <FadeUp delay={0.4}>
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                  <h3 className="font-syne font-bold text-navy mb-4">Browse by Topic</h3>
                  <div className="space-y-1">
                    {categories.filter((c) => c !== "All").map((cat) => (
                      <button key={cat} onClick={() => setActiveCategory(cat)} className={`w-full flex items-center justify-between py-2.5 px-3 rounded-xl text-sm transition-colors ${activeCategory === cat ? "bg-lime/10 text-lime font-semibold" : "text-gray-500 hover:bg-gray-50 hover:text-navy"}`}>
                        <span>{cat}</span>
                        <ChevronRight size={14} />
                      </button>
                    ))}
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}