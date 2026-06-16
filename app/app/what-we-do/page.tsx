"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Dumbbell, Star, Plane, Stethoscope, Users, Trophy, Target, CheckCircle2, ChevronRight } from "lucide-react";
import { FadeUp, SectionLabel, SectionHeading, Card } from "@/components/ui";
import { useCountUp } from "@/hooks/useCountUp";

const impactAreas = [
  { icon: Dumbbell, title: "Equipment & Gear", color: "text-lime", bg: "bg-lime/10", desc: "Sourcing and distributing quality sports equipment to athletes in need across India's towns and villages.", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop" },
  { icon: Star, title: "Coaching Excellence", color: "text-gold", bg: "bg-gold/10", desc: "Pairing talented athletes with certified coaches who develop both skill and mental strength.", img: "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=500&h=300&fit=crop" },
  { icon: Plane, title: "Travel & Competition", color: "text-blue-500", bg: "bg-blue-500/10", desc: "Funding travel, accommodation, and entry fees for state, national, and international competitions.", img: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=500&h=300&fit=crop" },
  { icon: Stethoscope, title: "Health & Nutrition", color: "text-red-500", bg: "bg-red-500/10", desc: "Medical camps, nutrition counselling, physiotherapy, and mental wellness programs.", img: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=500&h=300&fit=crop" },
  { icon: Users, title: "Community Programs", color: "text-purple-500", bg: "bg-purple-500/10", desc: "Grassroots sports clinics, school programs, and community tournaments that discover hidden talent.", img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&h=300&fit=crop" },
  { icon: Trophy, title: "Recognition & Awards", color: "text-orange-500", bg: "bg-orange-500/10", desc: "Annual awards and recognition for outstanding athletes, coaches, and volunteers.", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=300&fit=crop" },
];

const programs = [
  {
    title: "Grassroots Discovery Program",
    tag: "Talent Identification",
    desc: "Our scouting network spans 25+ states, working with schools, panchayats, and local sports clubs to find tomorrow's champions. Annual talent identification camps attract over 5,000 participants.",
    bullets: ["Annual inter-district talent hunts", "Partnerships with 200+ schools", "Dedicated female athlete tracks", "Rural outreach in 18 states"],
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&h=500&fit=crop",
  },
  {
    title: "Elite Coaching Academy",
    tag: "Skill Development",
    desc: "The BSF Coaching Academy provides structured, periodised training under experienced coaches. Athletes receive individualised training plans, video analysis, and regular performance reviews.",
    bullets: ["50+ certified coaches on roster", "Sport-science backed training", "Digital performance tracking", "Mental strength workshops"],
    img: "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=700&h=500&fit=crop",
  },
  {
    title: "Competition Access Fund",
    tag: "Competitive Exposure",
    desc: "Financial barriers should never stop a talented athlete from competing. Our fund covers registration, travel, accommodation, and incidentals for qualifying athletes.",
    bullets: ["₹2 Cr+ disbursed annually", "100+ athletes sponsored per year", "National & international coverage", "Zero processing fees for athletes"],
    img: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=700&h=500&fit=crop",
  },
  {
    title: "Athlete Wellness Initiative",
    tag: "Health & Wellbeing",
    desc: "High-performance sport demands peak physical and mental health. Our wellness initiative provides comprehensive support including medical check-ups, nutrition planning, and psychology sessions.",
    bullets: ["Free annual health check-ups", "Registered dietitian access", "Sports psychology sessions", "Injury rehabilitation support"],
    img: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=700&h=500&fit=crop",
  },
];

const whyGetInvolved = [
  { title: "Real, Measurable Impact", desc: "85% of every donation reaches athletes directly. We publish annual impact reports with full financial transparency." },
  { title: "Diverse Volunteer Roles", desc: "From coaching assistance to event management, digital marketing to fundraising — there's a role for every skill set." },
  { title: "A National Community", desc: "Join a growing network of 500+ volunteers, 30+ corporate partners, and thousands of supporters across India." },
  { title: "Recognition & Growth", desc: "Top volunteers and partners are recognised at our annual awards ceremony and featured in our national campaigns." },
];

function StatBox({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(end, 2000);
  return (
    <div ref={ref} className="text-center p-6">
      <div className="font-syne font-bold text-4xl lg:text-5xl text-white">{count}{suffix}</div>
      <div className="text-white/50 text-sm mt-1">{label}</div>
    </div>
  );
}

export default function WhatWeDoPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <>
      {/* HERO — full screen with video */}
      <section ref={heroRef} className="relative h-screen min-h-[600px] flex items-center bg-navy overflow-hidden">
        <motion.div style={{ y: videoY }} className="absolute inset-0">
                   <video
  autoPlay
  muted
  loop
  playsInline
  className="w-full h-full object-cover opacity-100"
  poster="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1600&h=900&fit=crop"
>
  <source src="/videos/2.mp4" type="video/mp4" />
</video>
        </motion.div>
        {/* <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/60 to-navy/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" /> */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-lime to-transparent opacity-60" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <SectionLabel>What We Do</SectionLabel>
<h1 className="font-syne font-bold leading-[0.95] mb-5 text-white">
  <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">Building</span>
  <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-gradient">Champions</span>
  <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">For Bharat</span>
</h1>
            <div className="w-16 h-0.5 bg-lime mt-8 mb-6" />
            <p className="text-white/60 text-lg max-w-xl leading-relaxed">
              Six pillars. Thousands of athletes. One mission — to ensure no Indian talent goes unrecognised due to financial barriers.
            </p>
            <div className="flex gap-4 mt-10">
              <Link href="#programs" className="inline-flex items-center gap-2 px-7 py-4 bg-lime hover:bg-lime-dark text-navy font-bold rounded-xl text-sm transition-all duration-300 hover:shadow-xl hover:shadow-lime/30">
                Our Programs <ArrowRight size={16} />
              </Link>
              <Link href="#impact" className="inline-flex items-center gap-2 px-7 py-4 border border-white/25 text-white rounded-xl font-semibold text-sm hover:bg-white/10">
                See Our Impact
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <motion.div
            className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </section>

      {/* KEY IMPACT AREAS — cards with images */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <SectionLabel>Key Impact Areas</SectionLabel>
            <SectionHeading className="mt-4">Six Pillars of Athlete Support</SectionHeading>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Every program we run is designed to address a real barrier that prevents talented athletes from fulfilling their potential.</p>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {impactAreas.map((area, i) => (
              <FadeUp key={area.title} delay={i * 0.08}>
                <div className="group rounded-3xl overflow-hidden bg-white border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-400 h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <Image src={area.img} alt={area.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                    <div className={`absolute bottom-4 left-4 w-10 h-10 rounded-xl ${area.bg} flex items-center justify-center`}>
                      <area.icon size={20} className={area.color} />
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-syne font-bold text-navy text-lg mb-2">{area.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed flex-1">{area.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BANNER — with parallax bg image */}
      <section id="impact" className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1600&h=600&fit=crop"
            alt="Impact background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-navy/85" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-x divide-white/10">
            <StatBox end={100} suffix="+" label="Medals Won" />
            <StatBox end={10000} suffix="+" label="Youth Impacted" />
            <StatBox end={50} suffix="+" label="Active Programs" />
            <StatBox end={500} suffix="+" label="Volunteers" />
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section id="programs" className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-20">
            <SectionLabel>Programs</SectionLabel>
            <SectionHeading className="mt-4">Our Flagship Programs</SectionHeading>
          </FadeUp>
          <div className="space-y-24">
            {programs.map((prog, i) => (
              <FadeUp key={prog.title} delay={0.1}>
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex lg:flex-row-reverse" : ""}`}>
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-lime/10 text-lime border border-lime/20 mb-4">{prog.tag}</span>
                    <h3 className="font-syne font-bold text-2xl lg:text-3xl text-navy mb-5">{prog.title}</h3>
                    <p className="text-gray-500 leading-relaxed mb-6">{prog.desc}</p>
                    <ul className="space-y-2.5">
                      {prog.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-3 text-sm text-gray-600">
                          <CheckCircle2 size={16} className="text-lime shrink-0" /> {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`rounded-3xl overflow-hidden aspect-video relative ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    <Image src={prog.img} alt={prog.title} fill className="object-cover" />
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES */}
      <section id="stories" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <SectionLabel>Success Stories</SectionLabel>
            <SectionHeading className="mt-4">Champions We&apos;ve Supported</SectionHeading>
          </FadeUp>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Ravi Kumar", sport: "Wrestling", state: "Haryana", desc: "From a small village with no access to a mat, Ravi is now a national-level wrestler after three years with BSF.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" },
              { name: "Meera Pillai", sport: "Badminton", state: "Kerala", desc: "BSF's equipment fund gave Meera her first professional racket. She went on to win the Under-19 State Championship.", img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&h=300&fit=crop" },
              { name: "Amrit Singh", sport: "Athletics", state: "Punjab", desc: "Amrit's 400m talent was spotted at a BSF camp. Now he holds the state junior record and trains at the national level.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop" },
            ].map((s, i) => (
              <FadeUp key={s.name} delay={i * 0.1}>
                <div className="bg-navy rounded-2xl overflow-hidden group hover:-translate-y-1 transition-all duration-300">
                  <div className="aspect-square relative">
                    <Image src={s.img} alt={s.name} fill className="object-cover opacity-70 group-hover:opacity-80 transition-opacity" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-lime bg-lime/10 px-2 py-0.5 rounded-full">{s.sport}</span>
                        <span className="text-xs text-white/60">{s.state}</span>
                      </div>
                      <h3 className="font-syne font-bold text-white text-xl">{s.name}</h3>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-white/60 text-sm leading-relaxed italic">&ldquo;{s.desc}&rdquo;</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY IMPACT */}
      <section className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeUp>
              <div className="aspect-[4/3] rounded-3xl overflow-hidden relative">
                <Image src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop" alt="Community" fill className="object-cover" />
              </div>
            </FadeUp>
            <FadeUp delay={0.2}>
              <SectionLabel>Community Impact</SectionLabel>
              <SectionHeading className="mt-4">Sport as a Tool for Social Change</SectionHeading>
              <p className="text-gray-500 mt-5 leading-relaxed">
                Beyond medals, sport builds character, community, and opportunity. BSF&apos;s community programs target underserved regions, bringing sporting infrastructure and opportunity to where it matters most.
              </p>
              <p className="text-gray-500 mt-4 leading-relaxed">
                We work in partnership with state governments, panchayats, schools, and corporations to create sustainable sporting ecosystems that outlast any single program.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {["25+ States Reached", "200+ School Partners", "50+ Community Camps/yr", "30+ NGO Partners"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <Target size={14} className="text-lime shrink-0" /> {item}
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* WHY GET INVOLVED */}
      <section className="py-24 bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <SectionLabel>Get Involved</SectionLabel>
            <SectionHeading light className="mt-4">Why Join the BSF Movement?</SectionHeading>
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyGetInvolved.map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-6 h-full hover:border-lime/30 transition-colors duration-300">
                  <div className="w-8 h-8 rounded-lg bg-lime/10 flex items-center justify-center mb-4">
                    <span className="font-syne font-bold text-lime text-sm">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="font-syne font-bold text-white text-lg mb-3">{item.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.4} className="text-center mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/volunteer" className="px-7 py-3.5 bg-lime hover:bg-lime-dark text-navy font-bold rounded-xl text-sm transition-all duration-300 hover:shadow-lg hover:shadow-lime/30 inline-flex items-center gap-2 justify-center">
              Volunteer Now <ArrowRight size={16} />
            </Link>
            <Link href="/partner" className="px-7 py-3.5 border border-white/20 hover:border-white/40 text-white font-semibold rounded-xl text-sm transition-all duration-300 hover:bg-white/5 inline-flex items-center gap-2 justify-center">
              Partner With Us <ChevronRight size={16} />
            </Link>
          </FadeUp>
        </div>
      </section>
    </>
  );
}