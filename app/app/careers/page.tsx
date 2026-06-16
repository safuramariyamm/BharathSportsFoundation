"use client";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Users, Zap, Globe, Coffee, BookOpen, MapPin, Clock, ChevronDown, ChevronUp } from "lucide-react";
import { FadeUp, SectionLabel, SectionHeading, Card } from "@/components/ui";

const benefits = [
  { icon: Heart, title: "Mission-Driven Work", desc: "Every day, your work directly impacts the lives of athletes striving to reach their potential.", color: "text-red-500", bg: "bg-red-500/10" },
  { icon: Users, title: "Passionate Team", desc: "Work alongside coaches, athletes, sports scientists, and changemakers who care deeply about what they do.", color: "text-lime", bg: "bg-lime/10" },
  { icon: Zap, title: "High Ownership", desc: "We're a lean organisation where every person has genuine responsibility and room to drive real change.", color: "text-gold", bg: "bg-gold/10" },
  { icon: Globe, title: "National Reach", desc: "Work on programs that span 25+ states — you'll see your impact from grassroots to national level.", color: "text-blue-500", bg: "bg-blue-500/10" },
  { icon: Coffee, title: "Flexible & Human", desc: "Flexible hours, hybrid/remote options, and a culture that respects life outside work.", color: "text-orange-500", bg: "bg-orange-500/10" },
  { icon: BookOpen, title: "Learning & Growth", desc: "Access to sports industry events, leadership workshops, and professional development budgets.", color: "text-purple-500", bg: "bg-purple-500/10" },
];

const openings = [
  {
    title: "Program Manager — Athlete Development",
    dept: "Programs",
    location: "Bengaluru (Hybrid)",
    type: "Full-Time",
    experience: "3–5 years",
    desc: "Lead BSF's flagship athlete development programs across 5 states. You'll manage coach partnerships, athlete pipelines, and program outcomes — working directly with our field team and impact measurement team.",
    responsibilities: [
      "Oversee talent identification camps in assigned states",
      "Manage relationships with 20+ coaches and trainers",
      "Track athlete progress and report program outcomes",
      "Coordinate with NGO and government partners",
    ],
    requirements: ["Degree in Sports Science, Management, or related field", "Experience in program management or sports administration", "Ability to travel 8–10 days/month", "Strong analytical and communication skills"],
  },
  {
    title: "Communications & Content Lead",
    dept: "Marketing",
    location: "Remote",
    type: "Full-Time",
    experience: "2–4 years",
    desc: "Tell the BSF story to the world. You'll own our content calendar, athlete stories, social media presence, and press communications to build a brand that inspires donors, volunteers, and partners.",
    responsibilities: [
      "Produce weekly blog content, athlete spotlights, and newsletters",
      "Manage Instagram, YouTube, and LinkedIn channels",
      "Coordinate with field teams for photo/video documentation",
      "Handle press inquiries and media relationships",
    ],
    requirements: ["Excellent English writing and storytelling skills", "Experience with social media management tools", "Basic video editing or content production skills", "Passion for sports and social impact"],
  },
  {
    title: "Partnerships & Fundraising Associate",
    dept: "Development",
    location: "Bengaluru / Mumbai",
    type: "Full-Time",
    experience: "1–3 years",
    desc: "Drive BSF's fundraising and corporate partnerships function. You'll identify new CSR partners, manage existing relationships, and lead grant applications to grow BSF's impact.",
    responsibilities: [
      "Identify and pitch to prospective corporate partners",
      "Draft partnership proposals, MoUs, and grant applications",
      "Maintain donor database and relationship management",
      "Report on partnership ROI and impact delivery",
    ],
    requirements: ["Experience in fundraising, sales, or business development", "Strong written communication and proposal writing skills", "Comfortable with data and CRM tools", "Network in Indian corporate/CSR circles is a plus"],
  },
  {
    title: "Field Coordinator — North India",
    dept: "Operations",
    location: "Delhi / Haryana",
    type: "Full-Time",
    experience: "1–2 years",
    desc: "Be BSF's eyes and ears on the ground in North India. You'll support talent camps, coordinate with local coaches, manage equipment distribution, and ensure program delivery in the region.",
    responsibilities: [
      "Coordinate logistics for talent camps and competitions",
      "Liaise with state sports bodies, schools, and panchayats",
      "Manage equipment inventory and distribution in the region",
      "Document athlete stories and program outcomes",
    ],
    requirements: ["Fluency in Hindi is essential", "Strong organisational and interpersonal skills", "Willingness to travel extensively within the region", "Background in sports, social work, or field operations preferred"],
  },
  {
    title: "Finance & Compliance Officer",
    dept: "Finance",
    location: "Bengaluru",
    type: "Full-Time",
    experience: "3–6 years",
    desc: "Ensure BSF's financial operations are rigorous, compliant, and transparent. You'll manage budgets, donor fund utilisation, FCRA compliance, and annual audits.",
    responsibilities: [
      "Manage day-to-day accounting and fund utilisation tracking",
      "Ensure FCRA compliance for foreign contributions",
      "Prepare donor reports and utilisation certificates",
      "Coordinate with external auditors annually",
    ],
    requirements: ["CA / CMA or equivalent finance qualification", "Knowledge of NGO accounting standards and FCRA", "Experience with Tally or similar accounting software", "High attention to detail and integrity"],
  },
];

const teamImages = [
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=400&h=300&fit=crop",
];

function JobCard({ job }: { job: typeof openings[0] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:border-lime/20 hover:shadow-md transition-all duration-300">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start sm:items-center justify-between gap-4 p-6 text-left"
      >
        <div className="flex-1">
          <div className="flex flex-wrap gap-2 mb-2">
            <span className="text-xs font-semibold bg-lime/10 text-lime px-2 py-0.5 rounded-full">{job.dept}</span>
            <span className="text-xs text-gray-400 flex items-center gap-1"><MapPin size={10} />{job.location}</span>
            <span className="text-xs text-gray-400 flex items-center gap-1"><Clock size={10} />{job.type}</span>
          </div>
          <h3 className="font-syne font-bold text-navy text-lg">{job.title}</h3>
          <p className="text-sm text-gray-500 mt-1">{job.experience} experience</p>
        </div>
        <div className="shrink-0 mt-1">
          {open ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
        </div>
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="px-6 pb-6 border-t border-gray-50"
        >
          <p className="text-gray-600 text-sm leading-relaxed mt-5 mb-5">{job.desc}</p>
          <div className="grid sm:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="font-syne font-bold text-navy text-sm mb-3">Key Responsibilities</h4>
              <ul className="space-y-2">
                {job.responsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-2 text-sm text-gray-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime mt-1.5 shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-syne font-bold text-navy text-sm mb-3">Requirements</h4>
              <ul className="space-y-2">
                {job.requirements.map((r) => (
                  <li key={r} className="flex items-start gap-2 text-sm text-gray-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Link
            href="mailto:careers@bharatsportsfoundation.org"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy hover:bg-navy-light text-white font-semibold text-sm rounded-xl transition-all duration-300 hover:-translate-y-0.5"
          >
            Apply for This Role <ArrowRight size={15} />
          </Link>
        </motion.div>
      )}
    </div>
  );
}

export default function CareersPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[70vh] flex items-center bg-navy overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=800&fit=crop"
          alt="BSF team"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <SectionLabel>Careers at BSF</SectionLabel>
            <h1 className="font-syne font-bold text-5xl sm:text-6xl lg:text-7xl text-white mt-5 mb-6 leading-[0.95]">
              Work That<br />
              <span className="text-gradient">Matters</span>
            </h1>
            <p className="text-white/60 text-xl max-w-xl leading-relaxed mb-10">
              Join a team of passionate sports advocates, program managers, storytellers, and changemakers building India's most impactful grassroots sports organisation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#openings" className="inline-flex items-center gap-2 px-7 py-4 bg-lime hover:bg-lime-dark text-navy font-bold rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-lime/30 hover:-translate-y-0.5 text-sm">
                View Open Positions <ArrowRight size={16} />
              </a>
              <a href="#culture" className="inline-flex items-center gap-2 px-7 py-4 border border-white/20 hover:border-white/40 text-white rounded-xl font-semibold text-sm transition-all duration-300 hover:bg-white/5">
                Our Culture
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHY WORK HERE */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <SectionLabel>Why BSF</SectionLabel>
            <SectionHeading className="mt-4">More Than a Job</SectionHeading>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">We believe that doing meaningful work should come with great conditions. Here&apos;s what makes BSF different.</p>
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <FadeUp key={b.title} delay={i * 0.08}>
                <Card className="flex gap-4 h-full">
                  <div className={`${b.bg} w-12 h-12 rounded-xl flex items-center justify-center shrink-0`}>
                    <b.icon size={22} className={b.color} />
                  </div>
                  <div>
                    <h3 className="font-syne font-bold text-navy text-lg mb-2">{b.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
                  </div>
                </Card>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM CULTURE */}
      <section id="culture" className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeUp>
              <SectionLabel>Team Culture</SectionLabel>
              <SectionHeading className="mt-4">We Work Hard,<br />We Celebrate Harder</SectionHeading>
              <p className="text-gray-500 mt-5 leading-relaxed">
                At BSF, culture isn&apos;t a slide deck — it&apos;s what happens when our team is on the ground at 6am setting up a talent camp, or staying up late to publish an athlete&apos;s story. We&apos;re driven by purpose, united by sport.
              </p>
              <p className="text-gray-500 mt-4 leading-relaxed">
                We have a flat hierarchy, open door policy at every level, and a genuine belief that great ideas come from everywhere — not just the top.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {["Flat hierarchy", "Open feedback culture", "Fortnightly team lunches", "Annual sports retreat", "Monthly impact sharings", "No-meeting Fridays (most weeks)"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-2 h-2 rounded-full bg-lime shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </FadeUp>
            <FadeUp delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {teamImages.map((img, i) => (
                  <div key={i} className={`rounded-2xl overflow-hidden ${i === 0 ? "aspect-square" : i === 3 ? "aspect-square" : "aspect-video"} relative`}>
                    <Image src={img} alt={`Team ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section id="openings" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <SectionLabel>Open Positions</SectionLabel>
            <SectionHeading className="mt-4">Join the Team</SectionHeading>
            <p className="text-gray-500 mt-4">We hire for character and capability. If you&apos;re passionate about sports and social impact, we want to hear from you.</p>
          </FadeUp>
          <div className="space-y-4">
            {openings.map((job, i) => (
              <FadeUp key={job.title} delay={i * 0.06}>
                <JobCard job={job} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION CTA */}
      <section className="py-24 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-lime/5 via-transparent to-transparent" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FadeUp>
            <SectionLabel>Don&apos;t See a Fit?</SectionLabel>
            <h2 className="font-syne font-bold text-3xl lg:text-5xl text-white mt-5 mb-5 leading-tight">
              Send Us an Open Application
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              We love meeting talented people before we have a specific opening. Send your CV and a note about what you&apos;d like to work on — we read every application.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="mailto:careers@bharatsportsfoundation.org"
                className="inline-flex items-center gap-2 px-7 py-4 bg-lime hover:bg-lime-dark text-navy font-bold rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-lime/30 hover:-translate-y-0.5 text-sm"
              >
                Email Your Application <ArrowRight size={16} />
              </Link>
              <Link href="/volunteer" className="inline-flex items-center gap-2 px-7 py-4 border border-white/20 hover:border-white/40 text-white font-semibold rounded-xl text-sm transition-all duration-300 hover:bg-white/5">
                Volunteer Instead
              </Link>
            </div>
            <p className="text-white/30 text-sm mt-6">careers@bharatsportsfoundation.org</p>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
