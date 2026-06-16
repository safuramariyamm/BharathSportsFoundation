"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import athlete1 from "/public/images/ath2-removebg-preview.png";
import athlete2 from "/public/images/ath3-removebg-preview.png";
import bsflogo from "../assets/bsf_logo-removebg-preview.png"
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight, Play, Medal, Users, Star, Target, Heart,
  Dumbbell, Plane, Stethoscope, ChevronRight, Clock, MapPin, Quote,
  Award, Globe, TrendingUp, CheckCircle, Sparkles, Trophy, Zap,
  Gift, Handshake, Briefcase, Shield, Utensils, Hotel, GraduationCap,
} from "lucide-react";

// Custom count-up hook
function useCountUp(end: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const increment = end / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [end, duration, hasAnimated]);

  return { count, ref };
}

function CountStat({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(end, 2200);
  return (
    <div ref={ref} className="text-center">
      <div className="font-syne font-bold text-4xl lg:text-5xl text-lime">{count}{suffix}</div>
      <div className="text-white/60 text-xs mt-1 uppercase tracking-wider">{label}</div>
    </div>
  );
}

const programCards = [
  {
    icon: Dumbbell,
    title: "EQUIPMENT AND GEAR SPONSORSHIP",
    shortTitle: "Equipment Sponsorship",
    description: "For many talented athletes, a lack of proper gear is the biggest barrier to progress. Through our grassroots sports programs in Bangalore, we ensure every deserving athlete receives quality equipment, including shoes, jerseys, practice kits, protective gear, and sport-specific accessories.",
    achievements: [
      "Eliminates financial barriers to training and competition",
      "Boosts athlete confidence and performance",
      "Enhances training quality and consistency",
      "Encourages participation in district and state-level events"
    ],
    cta: "Sponsor a Kit",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=500&fit=crop",
    color: "from-lime-500 to-emerald-500"
  },
  {
    icon: Star,
    title: "COACHING AND TRAINING PROGRAMS",
    shortTitle: "Coaching Programs",
    description: "Our structured coaching programs are led by certified coaches, former athletes, and experienced sports professionals who bring real on-ground expertise. They guide young talent through well-designed training modules that promote genuine skill development, consistent improvement, and long-term athletic performance.",
    achievements: [
      "Skill development and technique refinement",
      "Discipline and fitness conditioning",
      "Sports ethics and leadership development",
      "Personalized mentorship and goal-setting"
    ],
    cta: "Support Training Programs",
    image: "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=600&h=500&fit=crop",
    color: "from-amber-500 to-orange-500"
  },
  {
    icon: Plane,
    title: "TRAVEL AND ACCOMMODATION SUPPORT",
    shortTitle: "Travel Support",
    description: "Many promising athletes miss life-changing tournaments simply because they cannot afford the cost of travel or accommodation. Through this program, we make sure financial barriers never stop a deserving athlete from competing and showcasing their talent.",
    achievements: [
      "Safe and comfortable lodging",
      "Reliable transportation to and from events",
      "Seamless participation in state, national, and inter-district competitions",
      "Reduced stress for athletes and their families"
    ],
    cta: "Help an Athlete Compete",
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&h=500&fit=crop",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Heart,
    title: "HEALTH AND NUTRITION SUPPORT",
    shortTitle: "Health & Nutrition",
    description: "A strong athlete requires an even stronger physical and mental foundation. Through this comprehensive program, we ensure every athlete receives the essential health, nutrition, and wellness support needed to perform at their highest potential.",
    achievements: [
      "Professional nutritional guidance tailored to athletes",
      "Regular health checkups and body assessments",
      "Customized diet plans for performance and endurance",
      "Supplements where they are required",
      "Injury prevention education and support"
    ],
    cta: "Support Athlete Wellness",
    image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=600&h=500&fit=crop",
    color: "from-red-500 to-rose-500"
  },
];

const timeline = [
  { year: "Discovery", title: "Talent Identification", desc: "Scouts and community programs identify promising athletes from grassroots levels across India.", num: "01", icon: Target },
  { year: "Foundation", title: "Skill Development", desc: "Structured training programs build technical skills, discipline, and sportsmanship.", num: "02", icon: Dumbbell },
  { year: "Growth", title: "Competitive Exposure", desc: "Athletes participate in regional and national competitions to test their abilities.", num: "03", icon: TrendingUp },
  { year: "Excellence", title: "Elite Pathway", desc: "Top performers receive advanced coaching, international exposure, and career support.", num: "04", icon: Award },
];

      {/* ─── SUCCESS STORIES — Wide horizontal cutout banner cards ─── */}
      <section className="relative py-28 bg-gradient-to-b from-white via-gray-50 to-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-lime text-sm font-bold uppercase tracking-wider bg-lime/10 px-4 py-1.5 rounded-full inline-block">Real Stories, Real Impact</span>
            <h2 className="font-syne font-bold text-4xl sm:text-5xl text-navy mt-5 leading-tight">
              Athletes Who Made It
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">Real journeys. Real victories. Powered by BSF.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Card 1 - Priya Sharma */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative overflow-visible group"
            >
              <div className="relative h-[340px] rounded-3xl bg-gradient-to-br from-navy via-navy/95 to-navy/90 shadow-xl overflow-visible border border-white/10 group-hover:border-lime/30 transition-all duration-500">
                {/* Text Content - Left Side */}
                <div className="relative z-10 h-full flex flex-col justify-center p-6 md:p-7 max-w-[48%]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-lime bg-lime/20 px-2 py-0.5 rounded-full">Athletics</span>
                    <span className="text-lg">🥇</span>
                  </div>
                  <h3 className="font-syne font-bold text-2xl text-white mb-1">Priya Sharma</h3>
                  <p className="text-lime text-xs font-semibold mb-3">National Gold Medalist</p>
                  <p className="text-white/60 text-sm leading-relaxed line-clamp-3">
                    "BSF gave me equipment, coaching, and belief. Today I compete nationally and inspire others in my village."
                  </p>
                  <div className="flex items-center justify-between mt-4">
                    <p className="text-white/30 text-xs flex items-center gap-1">
                      <MapPin size={10} /> Rajasthan
                    </p>
                    <Link href="/success-stories" className="text-lime hover:text-lime-dark transition-colors text-sm font-medium flex items-center gap-1">
                      Read More <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>

                {/* Athlete Image - Overflowing outside on right side */}
                <div className="absolute right-[-35px] bottom-[-5px] w-[240px] h-[145%] z-20 pointer-events-none">
                  <div className="relative w-full h-full">
                    <Image
                      src="athlete1"
                      alt="Priya Sharma"
                      fill
                      className="object-contain object-bottom"
                      style={{ objectPosition: "bottom 10% right" }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 2 - Arjun Mehta */}
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative overflow-visible group"
            >
              <div className="relative h-[340px] rounded-3xl bg-gradient-to-br from-navy via-navy/95 to-navy/90 shadow-xl overflow-visible border border-white/10 group-hover:border-lime/30 transition-all duration-500">
                {/* Text Content - Left Side */}
                <div className="relative z-10 h-full flex flex-col justify-center p-6 md:p-7 max-w-[48%]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-lime bg-lime/20 px-2 py-0.5 rounded-full">Wrestling</span>
                    <span className="text-lg">🏆</span>
                  </div>
                  <h3 className="font-syne font-bold text-2xl text-white mb-1">Arjun Mehta</h3>
                  <p className="text-lime text-xs font-semibold mb-3">Commonwealth Qualifier</p>
                  <p className="text-white/60 text-sm leading-relaxed line-clamp-3">
                    "Without travel funding from BSF, I'd have never made it to nationals. They saw my potential before I did."
                  </p>
                  <div className="flex items-center justify-between mt-4">
                    <p className="text-white/30 text-xs flex items-center gap-1">
                      <MapPin size={10} /> Haryana
                    </p>
                    <Link href="/success-stories" className="text-lime hover:text-lime-dark transition-colors text-sm font-medium flex items-center gap-1">
                      Read More <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>

                {/* Athlete Image - Overflowing outside on right side */}
                <div className="absolute right-[-15px] bottom-0 w-[190px] h-[135%] md:w-[210px] z-20 pointer-events-none">
                  <div className="relative w-full h-full">
                    <Image
                      src="athelete2"
                      alt="Arjun Mehta"
                      fill
                      className="object-contain object-bottom"
                      style={{ objectPosition: "bottom 10% center" }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 3 - Kavya Reddy */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative overflow-visible group"
            >
              <div className="relative h-[340px] rounded-3xl bg-gradient-to-br from-navy via-navy/95 to-navy/90 shadow-xl overflow-visible border border-white/10 group-hover:border-lime/30 transition-all duration-500">
                {/* Text Content - Left Side */}
                <div className="relative z-10 h-full flex flex-col justify-center p-6 md:p-7 max-w-[48%]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-lime bg-lime/20 px-2 py-0.5 rounded-full">Badminton</span>
                    <span className="text-lg">🏅</span>
                  </div>
                  <h3 className="font-syne font-bold text-2xl text-white mb-1">Kavya Reddy</h3>
                  <p className="text-lime text-xs font-semibold mb-3">State Champion U-19</p>
                  <p className="text-white/60 text-sm leading-relaxed line-clamp-3">
                    "The coaching program connected me with a coach who unlocked a side of my game I never knew existed."
                  </p>
                  <div className="flex items-center justify-between mt-4">
                    <p className="text-white/30 text-xs flex items-center gap-1">
                      <MapPin size={10} /> Telangana
                    </p>
                    <Link href="/success-stories" className="text-lime hover:text-lime-dark transition-colors text-sm font-medium flex items-center gap-1">
                      Read More <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>

                {/* Athlete Image - Overflowing outside on right side */}
                <div className="absolute right-[-35px] bottom-[-5px] w-[240px] h-[145%] z-20 pointer-events-none">
                  <div className="relative w-full h-full">
                    <Image
                      src="athlete1"
                      alt="Kavya Reddy"
                      fill
                      className="object-contain object-bottom"
                      style={{ objectPosition: "bottom 10% center" }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

export default function HomePage() {
  const heroRef = useRef(null);
  const missionRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  
  const { scrollYProgress: missionProgress } = useScroll({ target: missionRef, offset: ["start end", "end start"] });
  const missionY = useTransform(missionProgress, [0, 1], [50, -50]);
  const missionOpacity = useTransform(missionProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.6]);

  // Auto-slide carousel every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % programCards.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const programsRef = useRef(null);

const { scrollYProgress: programsProgress } = useScroll({
  target: programsRef,
  offset: ["start start", "end end"],
});

const bgOpacity = useTransform(programsProgress, [0, 0.35, 1], [0.15, 0.55, 0.9]);
const bgScale = useTransform(programsProgress, [0, 1], [1.15, 1]);
const overlayOpacity = useTransform(programsProgress, [0, 0.6, 1], [0.85, 0.55, 0.25]);

const programOpacity = [
  useTransform(programsProgress, [0.05, 0.18], [0, 1]),
  useTransform(programsProgress, [0.22, 0.35], [0, 1]),
  useTransform(programsProgress, [0.39, 0.52], [0, 1]),
  useTransform(programsProgress, [0.56, 0.69], [0, 1]),
];

const programX = [
  useTransform(programsProgress, [0.05, 0.18], [-60, 0]),
  useTransform(programsProgress, [0.22, 0.35], [-60, 0]),
  useTransform(programsProgress, [0.39, 0.52], [-60, 0]),
  useTransform(programsProgress, [0.56, 0.69], [-60, 0]),
];

  return (
    <>
      {/* ─── HERO ─── */}
      <section ref={heroRef} className="relative h-screen min-h-[720px] flex items-center overflow-hidden">
        <motion.div style={{ y: videoY, scale: heroScale }} className="absolute inset-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1600&h=900&fit=crop">
            <source src="/videos/1.mp4" type="video/mp4" />
          </video>
        </motion.div>
        
        <div className="absolute inset-0 bg-black/60" />
        
        <motion.div style={{ opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
          <div className="max-w-3xl">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-lime/20 text-lime border border-lime/40 mb-6">
                <Medal size={11} /> India's Premier Sports Foundation
              </span>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
              <h1 className="font-syne font-bold leading-[0.95] mb-5 text-white">
                <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl tracking-tight">Building</span>
                <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl bg-gradient-to-r from-lime via-white to-lime bg-clip-text text-transparent">Champions</span>
                <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl tracking-tight">For Bharat</span>
              </h1>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}>
              <div className="w-20 h-0.5 bg-lime mb-6" />
              <p className="text-white/80 text-base lg:text-lg max-w-lg mb-10 leading-relaxed">
                Empowering grassroots athletes with equipment, coaching, competition access, and healthcare — transforming potential into national pride.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="group inline-flex items-center gap-2 px-8 py-4 bg-lime hover:bg-lime-dark text-navy font-bold rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-lime/30 hover:-translate-y-1 text-sm">
                Donate Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/what-we-do" className="inline-flex items-center gap-2 px-8 py-4 border border-white/40 hover:border-white/70 text-white rounded-full font-semibold text-sm transition-all duration-300 hover:bg-white/10">
                <Play size={14} className="fill-current" /> Our Story
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats bar with blue gradient overlay */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy via-navy/95 via-70% to-transparent pt-12 pb-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-white/10">
              <CountStat end={100} suffix="+" label="Medals Won" />
              <CountStat end={10000} suffix="+" label="Youth Impacted" />
              <CountStat end={50} suffix="+" label="Programs" />
              <CountStat end={25} suffix="+" label="States Covered" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* ─── MISSION & VISION ─── */}
      <section ref={missionRef} className="relative py-28 overflow-hidden bg-gradient-to-b from-navy via-navy/98 to-navy">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-lime/5 via-transparent to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            style={{ y: missionY, opacity: missionOpacity }}
            className="text-center mb-16"
          >
            <span className="text-lime text-sm font-bold uppercase tracking-wider bg-lime/10 px-4 py-1.5 rounded-full inline-block">Who We Are</span>
            <h2 className="font-syne font-bold text-4xl sm:text-5xl text-white mt-5 leading-tight">
              Mission & Vision
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 h-full border border-white/10 hover:border-lime/30 transition-all duration-500 group overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-lime/20 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                <Target size={40} className="text-lime mb-6 relative z-10" />
                <h3 className="font-syne font-bold text-2xl text-white mb-4 relative z-10">Our Mission</h3>
                <p className="text-white/70 leading-relaxed relative z-10 text-lg">
                  To identify, nurture, and empower grassroots sporting talent across India by providing access to equipment, professional coaching, competitive opportunities, and comprehensive healthcare — ensuring that financial barriers never stand between an athlete and their potential.
                </p>
                <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-6 relative z-10">
                  <div>
                    <div className="text-lime font-syne font-bold text-3xl">2018</div>
                    <div className="text-white/50 text-sm">Founded with purpose</div>
                  </div>
                  <div>
                    <div className="text-lime font-syne font-bold text-3xl">501(c)(3)</div>
                    <div className="text-white/50 text-sm">Registered NGO</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-5 space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-gradient-to-br from-lime/10 to-lime/5 rounded-3xl p-6 border border-lime/20"
              >
                <Star size={28} className="text-lime mb-4" />
                <h3 className="font-syne font-bold text-xl text-white mb-2">Our Vision</h3>
                <p className="text-white/60 leading-relaxed">
                  A future where every Indian child, regardless of economic background, has access to sporting excellence and the chance to represent Bharat on the world stage.
                </p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 border border-white/10"
              >
                <Heart size={28} className="text-lime mb-4" />
                <h3 className="font-syne font-bold text-xl text-white mb-3">Our Values</h3>
                <div className="grid grid-cols-2 gap-3">
                  {["Inclusivity & Equal Access", "Excellence & Integrity", "Community & Collaboration", "Transparency & Impact"].map((v) => (
                    <div key={v} className="flex items-center gap-2 text-white/60 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-lime shrink-0" />
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F5F6F8] to-transparent" />
      </section>

{/* ─── PROGRAMS — Scroll Reveal Background ─── */}
<section ref={programsRef} className="relative min-h-[220vh] bg-navy">
  <div className="sticky top-0 h-screen overflow-hidden flex items-center">
    {/* Background Image */}
    <motion.div
      style={{ opacity: bgOpacity, scale: bgScale }}
      className="absolute inset-0"
    >
      <Image
        src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1800&h=1100&fit=crop"
        alt="Athlete training"
        fill
        className="object-cover"
      />
    </motion.div>

    {/* Dark overlay */}
    <motion.div
      style={{ opacity: overlayOpacity }}
      className="absolute inset-0 bg-navy"
    />

    <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/75 to-transparent" />

    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-lime text-sm font-bold uppercase tracking-wider bg-lime/10 px-4 py-1.5 rounded-full inline-block">
          What We Do
        </span>

        <h2 className="font-syne font-bold text-4xl sm:text-5xl lg:text-6xl text-white mt-6 leading-tight">
          Four Ways We Build Champions
        </h2>

        <p className="text-white/60 mt-5 max-w-xl leading-relaxed">
          From equipment and coaching to travel and wellness, every program is designed to remove barriers for aspiring athletes.
        </p>

        <div className="mt-14 space-y-8">
          {programCards.map((program, idx) => (
            <motion.div
              key={program.title}
              style={{
                opacity: programOpacity[idx],
                x: programX[idx],
              }}
              className="flex items-start gap-6"
            >
              <span className="font-syne font-bold text-5xl text-lime/40 leading-none">
                {String(idx + 1).padStart(2, "0")}
              </span>

              <div>
                <h3 className="font-syne font-bold text-2xl text-white">
                  {program.shortTitle}
                </h3>

                <p className="text-white/55 text-sm mt-2 max-w-lg leading-relaxed">
                  {program.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <Link
          href="/what-we-do"
          className="inline-flex items-center gap-2 mt-12 px-7 py-3.5 bg-lime hover:bg-lime-dark text-navy font-bold rounded-full text-sm transition-all duration-300"
        >
          Explore All Programs <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  </div>
</section>

      {/* ─── ATHLETE JOURNEY — with glassmorphism ─── */}
      <section className="relative py-28 bg-navy overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-lime/10 via-transparent to-transparent" />
        
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/5 to-transparent backdrop-blur-sm" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-lime text-sm font-bold uppercase tracking-wider bg-lime/10 px-4 py-1.5 rounded-full inline-block">The Path to Greatness</span>
            <h2 className="font-syne font-bold text-4xl sm:text-5xl text-white mt-5 leading-tight">
              From Grassroots to Glory
            </h2>
          </motion.div>

          <div className="relative">
            <svg className="absolute top-1/2 left-0 w-full h-32 -translate-y-1/2 pointer-events-none hidden lg:block" preserveAspectRatio="none">
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#84cc16" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#84cc16" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#84cc16" stopOpacity="0.3" />
                </linearGradient>
              </defs>
              <path d="M0,40 Q200,0 400,40 T800,40 T1200,20" stroke="url(#lineGradient)" strokeWidth="2" fill="none" strokeDasharray="8 8" />
            </svg>
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {timeline.map((step, i) => (
                <motion.div
                  key={step.year}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="relative group"
                >
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="relative">
                      <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-lime/20 to-lime/5 border-2 border-lime/40 flex flex-col items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:border-lime shadow-lg backdrop-blur-sm">
                        <step.icon size={28} className="text-lime mb-1" />
                        <span className="text-white/60 text-[10px] uppercase tracking-wider mt-1">{step.year}</span>
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-lime/20 flex items-center justify-center text-lime font-bold text-xs backdrop-blur-sm">
                        {step.num}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-syne font-bold text-white text-lg mb-2 group-hover:text-lime transition-colors">{step.title}</h3>
                      <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/5 to-transparent backdrop-blur-sm" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-navy via-navy/80 to-transparent opacity-50" />
      </section>

      {/* ─── IMPACT — Using only navy, lime, and white colors ─── */}
      <section className="relative bg-white py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-lime text-sm font-bold uppercase tracking-wider bg-lime/10 px-4 py-1.5 rounded-full inline-block">Our Impact</span>
            <h2 className="font-syne font-bold text-4xl sm:text-5xl text-navy mt-5 leading-tight">
              Numbers That Tell Our Story
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Every statistic represents a real person whose life was changed through the power of sport.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { value: "100+", label: "Medals Won", icon: Trophy, color: "from-lime-500 to-lime-400" },
              { value: "10,000+", label: "Youth Impacted", icon: Users, color: "from-lime-500 to-lime-400" },
              { value: "25+", label: "States Covered", icon: Globe, color: "from-lime-500 to-lime-400" },
            ].map((stat, idx) => {
              const { count, ref } = useCountUp(stat.value === "100+" ? 100 : stat.value === "10,000+" ? 10000 : 25, 2000);
              const displayValue = stat.value === "10,000+" ? `${count}+` : `${count}+`;
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  ref={ref}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="text-center group"
                >
                  <div className="relative inline-flex items-center justify-center mb-4">
                    <div className={`w-32 h-32 rounded-full bg-gradient-to-br ${stat.color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />
                    <div className={`absolute w-24 h-24 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={40} className="text-navy" />
                    </div>
                  </div>
                  <div className="font-syne font-bold text-4xl text-navy">{displayValue}</div>
                  <div className="text-gray-500 text-sm mt-1 uppercase tracking-wider">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link href="/what-we-do#impact" className="inline-flex items-center gap-2 px-6 py-3 bg-navy hover:bg-navy-light text-white rounded-xl font-semibold text-sm transition-all duration-300">
              See Full Impact Report <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </section>

{/* ─── SUCCESS STORIES — Athlete Cutout Cards ─── */}
<section className="relative py-28 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-24"
    >
      <span className="text-lime text-sm font-bold uppercase tracking-wider bg-lime/10 px-4 py-1.5 rounded-full inline-block">
        Real Stories, Real Impact
      </span>

      <h2 className="font-syne font-bold text-4xl sm:text-5xl text-navy mt-5 leading-tight">
        Athletes Who Made It
      </h2>

      <p className="text-gray-500 mt-4 max-w-xl mx-auto">
        Real journeys. Real victories. Powered by BSF.
      </p>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-14 lg:gap-16">
      {[
        {
          name: "Priya Sharma",
          sport: "Athletics",
          achievement: "National Gold Medalist",
          state: "Rajasthan",
          quote:
            "BSF gave me equipment, coaching, and belief. Today I compete nationally and inspire others in my village.",
          img: athlete1,
        },
        {
          name: "Arjun Mehta",
          sport: "Wrestling",
          achievement: "Commonwealth Qualifier",
          state: "Haryana",
          quote:
            "Without travel funding from BSF, I would have never made it to nationals. They saw my potential before I did.",
          img: athlete2,
        },
        {
          name: "Kavya Reddy",
          sport: "Badminton",
          achievement: "State Champion U-19",
          state: "Telangana",
          quote:
            "The coaching program connected me with a coach who unlocked a side of my game I never knew existed.",
          img: athlete1,
        },
      ].map((story, index) => (
<motion.div
  key={story.name}
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5, delay: index * 0.12 }}
  className="relative group pt-10"
>
  {/* Card */}
  <div className="relative h-[380px] rounded-[2rem] bg-gradient-to-b from-[#07152f] via-[#081a38] to-[#0b2146] shadow-2xl border border-white/10 overflow-visible px-7 pb-7 pt-[150px]">
    
    {/* Upgraded green glow behind image */}
    <div className="absolute -top-14 right-2 w-52 h-52 bg-gradient-to-br from-lime/45 via-lime/20 to-transparent rounded-full blur-3xl z-0" />

    {/* BSF logo watermark */}
    <div className="absolute -top-4 right-14 w-32 h-32 opacity-[0.07] z-0">
      <Image
        src={bsflogo}
        alt="BSF"
        fill
        className="object-contain"
      />
    </div>

    {/* Outer halo ring */}
    <div
      className="absolute -top-8 right-10 w-40 h-40 rounded-full
      border-2 border-lime/25 bg-lime/5 z-10"
    />

    {/* Inner halo ring */}
    {/* <div
      className="absolute top-5 right-[4.8rem] w-24 h-24 rounded-full
      border border-lime/25 z-10"
    /> */}

    {/* Athlete Image - keep position intact */}
    <div className="absolute -top-[4.5rem] right-[0.75rem] z-20 w-[210px] h-[220px] pointer-events-none">
      <Image
        src={story.img}
        alt={story.name}
        fill
        className="object-contain object-top drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
      />
    </div>

    {/* Text Content */}
    <div className="relative z-30 mt-auto">
      <span className="inline-flex px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-lime/15 text-lime mb-3">
        {story.sport}
      </span>

      <h3 className="font-syne text-2xl font-bold text-white leading-tight">
        {story.name}
      </h3>

      <p className="text-lime mt-1 text-xs font-semibold">
        {story.achievement}
      </p>

      <div className="mt-4 p-4 rounded-2xl bg-white/5 border border-white/10">
        <p className="text-white/70 text-sm leading-relaxed italic line-clamp-3">
          “{story.quote}”
        </p>
      </div>

      <div className="flex items-center justify-between mt-5">
        <span className="text-white/40 text-xs flex items-center gap-1">
          <MapPin size={12} />
          {story.state}
        </span>
      </div>
    </div>
  </div>
</motion.div>
      ))}
    </div>
  </div>
</section>
      {/* ─── GET INVOLVED ─── */}
      <section className="relative bg-gray-100 py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-lime text-sm font-bold uppercase tracking-wider bg-lime/10 px-4 py-1.5 rounded-full inline-block">Join the Movement</span>
            <h2 className="font-syne font-bold text-4xl sm:text-5xl text-navy mt-5 leading-tight">
              Get Involved
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">There are many ways to support the next generation of Indian athletes.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Gift,
                title: "Donate",
                desc: "Your contribution directly funds equipment, coaching, and competition access for athletes in need.",
                buttonText: "Donate Now",
                link: "/contact",
              },
              {
                icon: Briefcase,
                title: "Partner With Us",
                desc: "Corporate partnerships help us scale our impact and reach more athletes across India.",
                buttonText: "Become a Partner",
                link: "/partner",
              },
              {
                icon: Users,
                title: "Volunteer",
                desc: "Join our team of dedicated volunteers and make a direct difference in athletes' lives.",
                buttonText: "Join Us",
                link: "/volunteer",
              },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                  <div className="w-16 h-16 rounded-2xl bg-navy flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:bg-lime group-hover:scale-110 transition-all duration-300">
                    <item.icon size={28} className="text-white group-hover:text-navy transition-colors" />
                  </div>
                  <h3 className="font-syne font-bold text-xl text-navy mb-3">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">{item.desc}</p>
                  <Link
                    href={item.link}
                    className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-navy/20 text-navy font-semibold rounded-xl text-sm hover:bg-navy hover:text-white hover:border-navy transition-all duration-300 group/link"
                  >
                    {item.buttonText} <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-navy to-transparent" />
      </section>

      {/* ─── DONATION CTA ─── */}
      <section className="relative py-32 bg-navy overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-20"
            poster="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&h=900&fit=crop">
            <source src="/videos/1.mp4" type="video/mp4" />
          </video>
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/95 to-navy/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-lime/15 via-transparent to-transparent" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Sparkles size={32} className="text-lime mx-auto mb-6" />
            <h2 className="font-syne font-bold text-4xl sm:text-5xl lg:text-6xl text-white mt-4 mb-6 leading-tight">
              Every Rupee Funds<br />a <span className="bg-gradient-to-r from-lime via-lime/80 to-lime bg-clip-text text-transparent">Champion's</span> Dream
            </h2>
            <p className="text-white/70 text-base max-w-2xl mx-auto mb-10 leading-relaxed">
              Your donation directly funds equipment, coaching, travel, and healthcare for athletes who cannot afford these on their own. 85% of funds go directly to athlete programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="group px-8 py-4 bg-lime hover:bg-lime-dark text-navy font-bold rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-lime/30 hover:-translate-y-1 text-base inline-flex items-center gap-2">
                Donate Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/partner" className="px-8 py-4 border-2 border-white/30 hover:border-white/60 text-white font-semibold rounded-full text-base transition-all duration-300 hover:bg-white/10">
                Become a Partner
              </Link>
            </div>
            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="text-white/40 text-xs tracking-wider">Trusted by athletes, coaches, and communities across India</p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}