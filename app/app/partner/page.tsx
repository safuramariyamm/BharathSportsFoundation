"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Handshake, Globe, BarChart3, Users, Trophy, CheckCircle2, Star, ChevronRight } from "lucide-react";
import { FadeUp, SectionLabel, SectionHeading, Card } from "@/components/ui";
import { useCountUp } from "@/hooks/useCountUp";

const partnershipModels = [
  {
    icon: Trophy,
    title: "Title Sponsorship",
    price: "₹50 Lakh+",
    color: "border-gold/30 bg-gold/5",
    iconColor: "text-gold",
    iconBg: "bg-gold/10",
    desc: "Be the face of BSF's flagship programs. Your brand becomes synonymous with grassroots sports excellence across India.",
    perks: [
      "Brand integration across all BSF communications",
      "Logo on athlete kits, event banners, and digital assets",
      "Speaking opportunity at BSF Annual Awards",
      "Exclusive athlete meet-and-greet sessions",
      "Dedicated impact report with your branding",
      "First right of refusal for next year",
    ],
    tag: "Most Prestigious",
  },
  {
    icon: Handshake,
    title: "Program Partner",
    price: "₹10–50 Lakh",
    color: "border-lime/30 bg-lime/5",
    iconColor: "text-lime",
    iconBg: "bg-lime/10",
    desc: "Co-own a specific BSF program — equipment drives, coaching academies, or wellness camps — with full naming rights.",
    perks: [
      "Naming rights for a specific BSF program",
      "Co-branded event presence and media coverage",
      "Quarterly impact updates with athlete stories",
      "Employee volunteering integration",
      "CSR certification and documentation",
      "Social media collaboration",
    ],
    tag: "Best Value",
  },
  {
    icon: Building2,
    title: "Corporate Sponsor",
    price: "₹1–10 Lakh",
    color: "border-blue-500/30 bg-blue-500/5",
    iconColor: "text-blue-500",
    iconBg: "bg-blue-500/10",
    desc: "Support BSF's general programs with a corporate donation that delivers verified CSR impact and brand visibility.",
    perks: [
      "Logo on BSF website and partner wall",
      "Annual impact certificate",
      "Social media shout-out and feature",
      "Invitation to BSF events",
      "CSR documentation for compliance",
    ],
    tag: "Great Entry Point",
  },
  {
    icon: Globe,
    title: "In-Kind Partner",
    price: "Goods / Services",
    color: "border-purple-500/30 bg-purple-500/5",
    iconColor: "text-purple-500",
    iconBg: "bg-purple-500/10",
    desc: "Donate equipment, services, technology, or expertise. Perfect for companies whose products directly support athletes.",
    perks: [
      "Sports equipment, nutrition products, tech tools",
      "Professional services (legal, accounting, design)",
      "Logistics and transportation support",
      "Media production or content creation",
      "Technology platforms or software licenses",
    ],
    tag: "Flexible",
  },
];

const impactMetrics = [
  { end: 30, suffix: "+", label: "Corporate Partners" },
  { end: 10, suffix: "Cr+", label: "Funds Mobilised" },
  { end: 10000, suffix: "+", label: "Athletes Reached" },
  { end: 25, suffix: "+", label: "States Covered" },
];

const currentPartners = [
  { name: "SportsTech India", type: "Title Sponsor", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop" },
  { name: "FitFuel Nutrition", type: "Program Partner", img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=100&h=100&fit=crop" },
  { name: "KhelGear", type: "In-Kind Partner", img: "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=100&h=100&fit=crop" },
  { name: "HealthFirst", type: "Program Partner", img: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=100&h=100&fit=crop" },
  { name: "EduSport Foundation", type: "NGO Partner", img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=100&h=100&fit=crop" },
  { name: "State Sports Council", type: "Government Partner", img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=100&h=100&fit=crop" },
];

function StatBox({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(end, 2000);
  return (
    <div ref={ref} className="text-center p-6">
      <div className="font-syne font-bold text-4xl lg:text-5xl text-lime">{count}{suffix}</div>
      <div className="text-white/60 text-sm mt-1">{label}</div>
    </div>
  );
}

export default function PartnerPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[70vh] flex items-center bg-navy overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=1600&h=800&fit=crop"
          alt="Corporate partnership"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
<motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <SectionLabel>Partner With Us</SectionLabel>
            <h1 className="font-syne font-bold text-5xl sm:text-6xl lg:text-7xl text-white mt-5 mb-6 leading-[0.95]">
              <span className="block text-5xl sm:text-6xl lg:text-7xl">Building</span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl text-gradient">Champions</span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl">Through Partnership</span>
            </h1>
            <p className="text-white/60 text-xl max-w-xl leading-relaxed mb-10">
              Join 30+ organisations that have partnered with Bharat Sports Foundation to create measurable social impact, fulfil CSR mandates, and build brand equity among India&apos;s sporting community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#models" className="inline-flex items-center gap-2 px-7 py-4 bg-lime hover:bg-lime-dark text-navy font-bold rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-lime/30 hover:-translate-y-0.5 text-sm">
                View Partnership Models <ArrowRight size={16} />
              </a>
              <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-4 border border-white/20 hover:border-white/40 text-white rounded-xl font-semibold text-sm transition-all duration-300 hover:bg-white/5">
                Talk to Our Team
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* IMPACT STATS */}
      <section className="py-16 bg-navy/95 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-x divide-white/10">
            {impactMetrics.map((m) => (
              <StatBox key={m.label} end={m.end} suffix={m.suffix} label={m.label} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY PARTNER */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeUp>
              <SectionLabel>Why Partner</SectionLabel>
              <SectionHeading className="mt-4">A Partnership That Delivers on Every Front</SectionHeading>
              <p className="text-gray-500 mt-5 leading-relaxed">
                Partnering with BSF isn&apos;t just philanthropy — it&apos;s a strategic investment. Our partners gain verified CSR impact, authentic brand association with India&apos;s sporting movement, and access to a community of athletes, coaches, and sports professionals.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  { title: "Verified CSR Impact", desc: "FCRA-compliant documentation, annual impact reports, and third-party audits for full regulatory confidence." },
                  { title: "Authentic Brand Association", desc: "Align your brand with grassroots sports and reach India's aspiring athlete community across 25+ states." },
                  { title: "Employee Engagement", desc: "Integrate BSF volunteering opportunities into your CSR programs for high employee participation and satisfaction." },
                  { title: "Media Coverage", desc: "BSF events and athlete stories regularly feature in national sports media, amplifying partner visibility." },
                ].map((item, i) => (
                  <div key={item.title} className="flex gap-4">
                    <CheckCircle2 size={20} className="text-lime shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-navy text-sm">{item.title}</p>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>
            <FadeUp delay={0.2}>
              <div className="relative">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=600&fit=crop" alt="Partnership meeting" fill className="object-cover" />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-lime/10 rounded-xl flex items-center justify-center"><BarChart3 size={24} className="text-lime" /></div>
                    <div>
                      <div className="font-syne font-bold text-2xl text-navy">85%</div>
                      <div className="text-gray-500 text-xs">Funds reach athletes directly</div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* PARTNERSHIP MODELS */}
      <section id="models" className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <SectionLabel>Partnership Models</SectionLabel>
            <SectionHeading className="mt-4">Choose Your Partnership Level</SectionHeading>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Flexible engagement models designed to match your CSR budget, communication goals, and impact expectations.</p>
          </FadeUp>
          <div className="grid md:grid-cols-2 gap-6">
            {partnershipModels.map((model, i) => (
              <FadeUp key={model.title} delay={i * 0.1}>
                <div className={`rounded-2xl border p-7 h-full ${model.color} hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}>
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl ${model.iconBg} flex items-center justify-center`}>
                      <model.icon size={22} className={model.iconColor} />
                    </div>
                    <span className="text-xs font-semibold bg-navy/5 text-navy px-3 py-1 rounded-full">{model.tag}</span>
                  </div>
                  <h3 className="font-syne font-bold text-navy text-xl mb-1">{model.title}</h3>
                  <p className={`font-syne font-bold text-lg mb-3 ${model.iconColor}`}>{model.price}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">{model.desc}</p>
                  <ul className="space-y-2">
                    {model.perks.map((perk) => (
                      <li key={perk} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle2 size={14} className={model.iconColor} />
                        {perk}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-navy hover:text-lime transition-colors">
                    Enquire Now <ChevronRight size={14} />
                  </Link>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CURRENT PARTNERS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <SectionLabel>Our Partners</SectionLabel>
            <SectionHeading className="mt-4">Organisations Supporting BSF</SectionHeading>
          </FadeUp>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {currentPartners.map((partner, i) => (
              <FadeUp key={partner.name} delay={i * 0.06}>
                <div className="bg-gray-50 rounded-2xl p-5 text-center border border-gray-100 hover:border-lime/20 hover:shadow-md transition-all duration-300 group">
                  <div className="w-14 h-14 rounded-xl overflow-hidden mx-auto mb-3">
                    <Image src={partner.img} alt={partner.name} width={56} height={56} className="object-cover group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <p className="font-syne font-bold text-navy text-xs leading-tight">{partner.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{partner.type}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-24 bg-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} className="text-gold fill-gold" />)}
            </div>
            <blockquote className="font-syne font-bold text-2xl lg:text-3xl text-white leading-relaxed mb-8">
              &ldquo;Our partnership with BSF gave us something no advertising campaign could — a genuine connection to India&apos;s sporting heartland. The ROI in terms of brand equity and employee pride has been extraordinary.&rdquo;
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-lime/20">
                <Image src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" alt="Partner" width={48} height={48} className="object-cover" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-white text-sm">Vikram Malhotra</p>
                <p className="text-white/40 text-xs">Head of CSR, SportsTech India</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* PARTNER CTA */}
      <section className="py-24 bg-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-12">
            <SectionLabel>Get In Touch</SectionLabel>
            <SectionHeading className="mt-4">Start a Partnership Conversation</SectionHeading>
            <p className="text-gray-500 mt-4">Tell us about your organisation and goals. Our partnerships team will get back to you within 24 hours.</p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <Card className="!p-8">
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">Organisation Name</label>
                  <input type="text" placeholder="Acme Corp Ltd." className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">Your Name</label>
                  <input type="text" placeholder="Priya Gupta" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all" />
                </div>
              </div>
              <div className="mb-5">
                <label className="block text-sm font-semibold text-navy mb-2">Work Email</label>
                <input type="email" placeholder="priya@acmecorp.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all" />
              </div>
              <div className="mb-5">
                <label className="block text-sm font-semibold text-navy mb-2">Partnership Interest</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all text-gray-600">
                  <option>Title Sponsorship</option>
                  <option>Program Partner</option>
                  <option>Corporate Sponsor</option>
                  <option>In-Kind Partner</option>
                  <option>Not Sure — Want to Discuss</option>
                </select>
              </div>
              <div className="mb-7">
                <label className="block text-sm font-semibold text-navy mb-2">Message</label>
                <textarea rows={4} placeholder="Tell us about your CSR goals, budget range, and any specific areas of sport or geography you'd like to focus on..." className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all resize-none" />
              </div>
              <button className="w-full py-4 bg-navy hover:bg-navy-light text-white font-bold rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 text-sm flex items-center justify-center gap-2">
                Send Partnership Enquiry <ArrowRight size={16} />
              </button>
            </Card>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
