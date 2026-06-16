"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Users, Trophy, Star, Clock, MapPin, CheckCircle2, Megaphone, Dumbbell, Laptop, Camera } from "lucide-react";
import { FadeUp, SectionLabel, SectionHeading, Card } from "@/components/ui";
import { useCountUp } from "@/hooks/useCountUp";

const benefits = [
  { icon: Heart, title: "Make Real Impact", desc: "Every hour you give directly supports an athlete's journey. You'll see the results in real faces and real stories.", color: "text-red-500", bg: "bg-red-500/10" },
  { icon: Trophy, title: "Build Your Portfolio", desc: "Gain hands-on experience in sports management, event coordination, coaching support, and nonprofit operations.", color: "text-gold", bg: "bg-gold/10" },
  { icon: Users, title: "Join a National Network", desc: "Connect with 500+ volunteers, coaches, athletes, and sports professionals across India.", color: "text-lime", bg: "bg-lime/10" },
  { icon: Star, title: "Be Recognised", desc: "Top volunteers are featured in our campaigns, honoured at our annual awards, and given leadership opportunities.", color: "text-blue-500", bg: "bg-blue-500/10" },
  { icon: Clock, title: "Flexible Commitment", desc: "Choose one-time events, recurring roles, or remote volunteering — we work around your schedule.", color: "text-purple-500", bg: "bg-purple-500/10" },
  { icon: MapPin, title: "Local & Remote Options", desc: "Volunteer in your city or contribute remotely through digital marketing, content creation, and research.", color: "text-orange-500", bg: "bg-orange-500/10" },
];

const roles = [
  { icon: Dumbbell, title: "Coaching Assistant", commitment: "4–8 hrs/week", type: "On-site", desc: "Support certified coaches at BSF training sessions. Help athletes with drills, warm-ups, and equipment management." },
  { icon: Megaphone, title: "Events Coordinator", commitment: "Project-based", type: "Hybrid", desc: "Help plan and run BSF tournaments, talent hunts, and fundraising events from logistics to on-ground execution." },
  { icon: Laptop, title: "Digital Volunteer", commitment: "2–5 hrs/week", type: "Remote", desc: "Support our digital team with social media, content writing, graphic design, or website management." },
  { icon: Camera, title: "Media & Documentation", commitment: "Project-based", type: "On-site", desc: "Photograph and film BSF events, athlete sessions, and community programs to tell our impact story visually." },
  { icon: Users, title: "Community Outreach", commitment: "Flexible", type: "On-site", desc: "Visit schools, panchayats, and community centres to spread awareness about BSF programs and talent identification camps." },
  { icon: Heart, title: "Athlete Support Buddy", commitment: "Ongoing", type: "Remote", desc: "Be a mentor and support system for young athletes navigating their sports journey — via calls, chats, and check-ins." },
];

const stories = [
  {
    name: "Sneha Nair",
    role: "Events Coordinator",
    location: "Kochi, Kerala",
    quote: "I started as a volunteer and within six months I was leading our state-level talent hunt with 800 participants. BSF gave me more responsibility than any job interview could have.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop",
    duration: "2 Years",
  },
  {
    name: "Rohit Verma",
    role: "Coaching Assistant",
    location: "Jaipur, Rajasthan",
    quote: "As a PE teacher, volunteering with BSF gave me access to professional coaches and sport-science methods I'd never have learned otherwise. My students are the real beneficiaries.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    duration: "3 Years",
  },
  {
    name: "Anjali Krishnan",
    role: "Digital Volunteer",
    location: "Bengaluru (Remote)",
    quote: "I designed one campaign graphic that reached 50,000 people. Knowing my skills helped raise money for an athlete's national competition — that feeling is irreplaceable.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    duration: "1 Year",
  },
];

function StatBox({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(end, 2000);
  return (
    <div ref={ref} className="text-center">
      <div className="font-syne font-bold text-4xl lg:text-5xl text-lime">{count}{suffix}</div>
      <div className="text-white/60 text-sm mt-1">{label}</div>
    </div>
  );
}

export default function VolunteerPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[70vh] flex items-center bg-navy overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1600&h=800&fit=crop"
          alt="Volunteers with athletes"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
<motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <SectionLabel>Volunteer With Us</SectionLabel>
            <h1 className="font-syne font-bold text-5xl sm:text-6xl lg:text-7xl text-white mt-5 mb-6 leading-[0.95]">
              <span className="block text-5xl sm:text-6xl lg:text-7xl">Building</span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl text-gradient">Champions</span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl">Together</span>
            </h1>
            <p className="text-white/60 text-xl max-w-xl leading-relaxed mb-10">
              Join 500+ volunteers who are the backbone of Bharat Sports Foundation — coaching, organising, mentoring, and storytelling to support India&apos;s next generation of champions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#apply" className="inline-flex items-center gap-2 px-7 py-4 bg-lime hover:bg-lime-dark text-navy font-bold rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-lime/30 hover:-translate-y-0.5 text-sm">
                Apply to Volunteer <ArrowRight size={16} />
              </a>
              <a href="#roles" className="inline-flex items-center gap-2 px-7 py-4 border border-white/20 hover:border-white/40 text-white rounded-xl font-semibold text-sm transition-all duration-300 hover:bg-white/5">
                Explore Roles
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-navy/95 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-white/10">
            <StatBox end={500} suffix="+" label="Active Volunteers" />
            <StatBox end={25} suffix="+" label="States Represented" />
            <StatBox end={12000} suffix="+" label="Volunteer Hours/Year" />
            <StatBox end={95} suffix="%" label="Would Volunteer Again" />
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <SectionLabel>Why Volunteer</SectionLabel>
            <SectionHeading className="mt-4">What You Get From Giving</SectionHeading>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Volunteering with BSF isn't just charity — it's a professional and personal growth experience unlike any other.</p>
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

      {/* VOLUNTEER ROLES */}
      <section id="roles" className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <SectionLabel>Open Roles</SectionLabel>
            <SectionHeading className="mt-4">Find Your Perfect Role</SectionHeading>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Whether you have 2 hours a week or 20, online or on-ground, there's a meaningful role for every skill set.</p>
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {roles.map((role, i) => (
              <FadeUp key={role.title} delay={i * 0.08}>
                <div className="bg-white rounded-2xl border border-gray-100 p-6 h-full hover:shadow-lg hover:border-lime/20 hover:-translate-y-1 transition-all duration-300 group">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-navy/5 flex items-center justify-center shrink-0 group-hover:bg-lime/10 transition-colors">
                      <role.icon size={20} className="text-navy group-hover:text-lime transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-syne font-bold text-navy">{role.title}</h3>
                      <div className="flex gap-2 mt-1">
                        <span className="text-xs bg-lime/10 text-lime px-2 py-0.5 rounded-full font-medium">{role.type}</span>
                        <span className="text-xs text-gray-400">{role.commitment}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{role.desc}</p>
                  <a href="#apply" className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/60 hover:text-lime transition-colors">
                    Apply for this role <ArrowRight size={12} />
                  </a>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* VOLUNTEER STORIES */}
      <section className="py-24 bg-navy overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <SectionLabel>Volunteer Stories</SectionLabel>
            <SectionHeading light className="mt-4">Hear From Our Community</SectionHeading>
          </FadeUp>
          <div className="grid md:grid-cols-3 gap-6">
            {stories.map((s, i) => (
              <FadeUp key={s.name} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-6 h-full hover:border-lime/30 transition-colors duration-300">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-lime/20 shrink-0">
                      <Image src={s.img} alt={s.name} width={56} height={56} className="object-cover" />
                    </div>
                    <div>
                      <p className="font-syne font-bold text-white">{s.name}</p>
                      <p className="text-lime text-xs font-medium">{s.role}</p>
                      <p className="text-white/40 text-xs flex items-center gap-1 mt-0.5"><MapPin size={10} />{s.location}</p>
                    </div>
                  </div>
                  <blockquote className="text-white/60 text-sm leading-relaxed italic mb-4">&ldquo;{s.quote}&rdquo;</blockquote>
                  <div className="pt-4 border-t border-white/10">
                    <span className="text-xs text-white/30">Volunteering for </span>
                    <span className="text-xs font-semibold text-lime">{s.duration}</span>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <SectionLabel>Process</SectionLabel>
            <SectionHeading className="mt-4">How to Get Started</SectionHeading>
          </FadeUp>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Apply Online", desc: "Fill out our simple volunteer application form with your skills, availability, and preferred role." },
              { step: "02", title: "Quick Interview", desc: "A 15-minute call with our volunteer coordinator to understand your goals and match you to the right role." },
              { step: "03", title: "Orientation", desc: "Attend a virtual or in-person orientation to learn about BSF's mission, guidelines, and your specific responsibilities." },
              { step: "04", title: "Start Making Impact", desc: "Hit the ground running. Your volunteer manager will support you every step of the way." },
            ].map((step, i) => (
              <FadeUp key={step.step} delay={i * 0.1}>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-navy flex items-center justify-center mx-auto mb-4">
                    <span className="font-syne font-bold text-lime text-xl">{step.step}</span>
                  </div>
                  <h3 className="font-syne font-bold text-navy text-lg mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION CTA */}
      <section id="apply" className="py-24 bg-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-12">
            <SectionLabel>Apply Now</SectionLabel>
            <SectionHeading className="mt-4">Ready to Join the Movement?</SectionHeading>
            <p className="text-gray-500 mt-4">Complete the form below and we'll be in touch within 48 hours.</p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">First Name</label>
                  <input type="text" placeholder="Rahul" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">Last Name</label>
                  <input type="text" placeholder="Sharma" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all" />
                </div>
              </div>
              <div className="mb-5">
                <label className="block text-sm font-semibold text-navy mb-2">Email Address</label>
                <input type="email" placeholder="rahul@example.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all" />
              </div>
              <div className="mb-5">
                <label className="block text-sm font-semibold text-navy mb-2">City / State</label>
                <input type="text" placeholder="Bengaluru, Karnataka" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all" />
              </div>
              <div className="mb-5">
                <label className="block text-sm font-semibold text-navy mb-2">Preferred Role</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all text-gray-600">
                  <option>Coaching Assistant</option>
                  <option>Events Coordinator</option>
                  <option>Digital Volunteer</option>
                  <option>Media & Documentation</option>
                  <option>Community Outreach</option>
                  <option>Athlete Support Buddy</option>
                </select>
              </div>
              <div className="mb-7">
                <label className="block text-sm font-semibold text-navy mb-2">Tell Us About Yourself</label>
                <textarea rows={4} placeholder="Your background, skills, and why you want to volunteer with BSF..." className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all resize-none" />
              </div>
              <button className="w-full py-4 bg-lime hover:bg-lime-dark text-navy font-bold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-lime/30 hover:-translate-y-0.5 text-sm flex items-center justify-center gap-2">
                Submit Application <ArrowRight size={16} />
              </button>
              <p className="text-xs text-gray-400 text-center mt-4">We respond within 48 hours. No spam, ever.</p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-16 bg-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <p className="text-white/50 text-sm mb-3">Prefer to donate instead?</p>
            <h2 className="font-syne font-bold text-3xl text-white mb-6">Every contribution makes a difference.</h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="px-7 py-3.5 bg-lime hover:bg-lime-dark text-navy font-bold rounded-xl text-sm transition-all duration-300 hover:shadow-lg hover:shadow-lime/30">
                Donate Now
              </Link>
              <Link href="/partner" className="px-7 py-3.5 border border-white/20 hover:border-white/40 text-white font-semibold rounded-xl text-sm transition-all duration-300 hover:bg-white/5">
                Partner With Us
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
