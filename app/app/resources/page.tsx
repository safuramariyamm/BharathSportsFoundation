"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, Download, BookOpen, Video, FileText, Star, Filter, ArrowRight, Play } from "lucide-react";
import { FadeUp, SectionLabel, SectionHeading } from "@/components/ui";

const categories = ["All", "Training Guides", "Nutrition", "Mental Health", "Policy Documents", "Research", "Videos"];

const resources = [
  { title: "Grassroots Talent Identification Handbook", cat: "Training Guides", type: "PDF", icon: FileText, desc: "A comprehensive guide for coaches and scouting officials to identify sporting talent at the grassroots level.", featured: true, downloads: "2.4K", color: "from-lime/20 to-lime/5", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop" },
  { title: "Athlete Nutrition Plan for Endurance Sports", cat: "Nutrition", type: "PDF", icon: FileText, desc: "Meal plans, macro breakdowns, and hydration strategies for endurance athletes competing at national level.", featured: false, downloads: "1.8K", color: "from-orange-500/20 to-orange-500/5", img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&h=300&fit=crop" },
  { title: "Mental Resilience Training for Young Athletes", cat: "Mental Health", type: "Guide", icon: BookOpen, desc: "Evidence-based psychological strategies to build mental toughness, manage competition anxiety, and recover from setbacks.", featured: true, downloads: "3.1K", color: "from-blue-500/20 to-blue-500/5", img: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=500&h=300&fit=crop" },
  { title: "BSF Annual Impact Report 2025", cat: "Policy Documents", type: "PDF", icon: FileText, desc: "Full financial transparency report with program outcomes, athlete statistics, and fund utilisation data.", featured: false, downloads: "892", color: "from-purple-500/20 to-purple-500/5", img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&h=300&fit=crop" },
  { title: "Coaching Fundamentals for School Sports", cat: "Training Guides", type: "Video", icon: Video, desc: "12-part video series covering fundamentals of coaching for school-level sports coaches across disciplines.", featured: false, downloads: "5.6K", color: "from-red-500/20 to-red-500/5", img: "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=500&h=300&fit=crop" },
  { title: "Sports Policy Framework: India 2025-30", cat: "Policy Documents", type: "PDF", icon: FileText, desc: "Analysis of the National Sports Policy and its implications for grassroots development organisations.", featured: false, downloads: "1.2K", color: "from-gold/20 to-gold/5", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=300&fit=crop" },
  { title: "Injury Prevention for Young Athletes", cat: "Training Guides", type: "Guide", icon: BookOpen, desc: "Physiotherapy-backed injury prevention protocols designed specifically for adolescent athletes.", featured: false, downloads: "2.9K", color: "from-green-500/20 to-green-500/5", img: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=500&h=300&fit=crop" },
  { title: "Research: Impact of Sports on Academic Performance", cat: "Research", type: "PDF", icon: FileText, desc: "Peer-reviewed study examining the relationship between regular sports participation and academic outcomes in Indian schools.", featured: false, downloads: "673", color: "from-blue-500/20 to-blue-500/5", img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500&h=300&fit=crop" },
  { title: "Fundraising for Sports NGOs: A Practical Guide", cat: "Policy Documents", type: "Guide", icon: BookOpen, desc: "Step-by-step guide for sports NGOs to diversify funding, write grants, and engage corporate partners.", featured: false, downloads: "1.4K", color: "from-pink-500/20 to-pink-500/5", img: "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=500&h=300&fit=crop" },
];

const typeColors: Record<string, string> = {
  PDF: "bg-red-500/10 text-red-600",
  Guide: "bg-blue-500/10 text-blue-600",
  Video: "bg-purple-500/10 text-purple-600",
};

const typeIcons: Record<string, React.ElementType> = {
  Video: Play,
  PDF: Download,
  Guide: BookOpen,
};

export default function ResourcesPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = resources.filter((r) => {
    const matchCat = activeCategory === "All" || r.cat === activeCategory;
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const featured = resources.filter((r) => r.featured);

  return (
    <>
      {/* HERO with video */}
      <section ref={heroRef} className="relative h-[75vh] min-h-[500px] flex items-center bg-navy overflow-hidden">
        <motion.div style={{ y: videoY }} className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-25"
            poster="https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1600&h=700&fit=crop"
          >
            <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
          </video>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/70 to-navy/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-lime to-transparent opacity-60" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <SectionLabel>Resource Library</SectionLabel>
            <h1 className="font-syne font-bold text-5xl sm:text-6xl lg:text-7xl text-white mt-6 mb-6 leading-[0.92]">
              <span className="block text-5xl sm:text-6xl lg:text-7xl">Building</span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl text-gradient">Champions</span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl">Through Knowledge</span>
            </h1>
            <div className="w-16 h-0.5 bg-lime mb-6" />
            <p className="text-white/60 max-w-xl text-lg leading-relaxed mb-10">
              Free guides, research papers, policy documents, and training resources to support athletes, coaches, and sports organisations across India.
            </p>
            <p className="text-white/60 max-w-xl text-lg leading-relaxed mb-10">
              Free guides, research papers, policy documents, and training resources to support athletes, coaches, and sports organisations across India.
            </p>

            {/* Search in hero */}
            <div className="max-w-lg relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="search"
                placeholder="Search resources..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 border border-white/15 text-white placeholder:text-white/40 focus:outline-none focus:border-lime/50 text-sm backdrop-blur-sm"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURED RESOURCES */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="flex items-center gap-2 mb-8">
            <Star size={16} className="text-gold" />
            <h2 className="font-syne font-bold text-xl text-navy">Featured Resources</h2>
          </FadeUp>
          <div className="grid sm:grid-cols-2 gap-6">
            {featured.map((res, i) => (
              <FadeUp key={res.title} delay={i * 0.1}>
                <div className="group rounded-3xl overflow-hidden bg-white border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-400 flex flex-col h-full cursor-pointer">
                  <div className="relative h-52 overflow-hidden">
                    <Image src={res.img} alt={res.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/90 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${typeColors[res.type]}`}>{res.type}</span>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="text-white/60 text-xs">{res.downloads} downloads</span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-syne font-bold text-navy text-lg mb-2 group-hover:text-lime transition-colors">{res.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">{res.desc}</p>
                    <button className="inline-flex items-center gap-2 text-sm font-bold text-lime hover:text-navy transition-colors">
                      <Download size={14} /> Download Free
                    </button>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* FILTERS + GRID */}
      <section className="py-16 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category pills */}
          <FadeUp className="flex items-center gap-3 mb-10 overflow-x-auto scrollbar-hide pb-2">
            <Filter size={16} className="text-gray-400 shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                  activeCategory === cat ? "bg-navy text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-navy hover:text-navy"
                }`}
              >
                {cat}
              </button>
            ))}
          </FadeUp>

          {/* Grid — proper card size */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((res, i) => {
              const ActionIcon = typeIcons[res.type] || Download;
              return (
                <FadeUp key={res.title} delay={i * 0.06}>
                  <div className="group rounded-3xl overflow-hidden bg-white border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-400 cursor-pointer flex flex-col h-full">
                    <div className="relative h-44 overflow-hidden">
                      <Image src={res.img} alt={res.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                      <div className="absolute top-3 left-3">
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${typeColors[res.type]}`}>{res.type}</span>
                      </div>
                      <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-lime group-hover:text-navy transition-all duration-300">
                        <ActionIcon size={14} className="text-white group-hover:text-navy" />
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <span className="text-xs font-semibold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md self-start mb-3">{res.cat}</span>
                      <h3 className="font-syne font-bold text-navy text-sm group-hover:text-lime transition-colors leading-snug mb-2 flex-1">{res.title}</h3>
                      <p className="text-gray-500 text-xs leading-relaxed mb-4 line-clamp-2">{res.desc}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <span className="text-xs text-gray-400">{res.downloads} downloads</span>
                        <button className="inline-flex items-center gap-1.5 text-xs font-bold text-navy hover:text-lime transition-colors">
                          <Download size={12} /> Download
                        </button>
                      </div>
                    </div>
                  </div>
                </FadeUp>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400">No resources found matching your search.</div>
          )}
        </div>
      </section>
    </>
  );
}