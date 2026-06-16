"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin, Clock, ChevronDown, ChevronUp, Instagram, Youtube, Twitter, Facebook, Linkedin } from "lucide-react";
import { FadeUp, SectionLabel, SectionHeading } from "@/components/ui";

const faqs = [
  {
    q: "How do I donate to Bharat Sports Foundation?",
    a: "You can donate via bank transfer, UPI, or cheque. Our bank details are available upon request at info@bharatsportsfoundation.org. We also accept donations through our registered partner platforms. All donations above ₹500 receive an 80G tax exemption certificate.",
  },
  {
    q: "Is my donation tax-deductible?",
    a: "Yes. Bharat Sports Foundation is registered under Section 80G of the Income Tax Act. You will receive an 80G certificate for all eligible donations within 7 working days of your contribution.",
  },
  {
    q: "How can my organisation partner with BSF?",
    a: "We offer multiple partnership models — from Title Sponsorship to In-Kind partnerships. Visit our Partner page for details, or email partnerships@bharatsportsfoundation.org to start a conversation. We respond within 24 hours.",
  },
  {
    q: "How do I volunteer with BSF?",
    a: "Visit our Volunteer page and complete the application form. We have on-ground and remote roles available. Our volunteer coordinator will be in touch within 48 hours of your application.",
  },
  {
    q: "Can I nominate an athlete for BSF support?",
    a: "Absolutely. If you know a talented athlete who could benefit from BSF's programs, email us at nominations@bharatsportsfoundation.org with the athlete's details, sport, current level, and why you believe they deserve support. We review all nominations.",
  },
  {
    q: "Does BSF work across all sports?",
    a: "Yes. BSF supports athletes across a wide range of Olympic and non-Olympic sports including athletics, wrestling, badminton, hockey, football, boxing, gymnastics, and more. Our programs are not limited to any single discipline.",
  },
  {
    q: "How is my donation used?",
    a: "85% of every donation goes directly to athlete programs — equipment, coaching, travel, and healthcare. 15% covers operational costs including administration, communications, and volunteer management. We publish a full financial impact report annually.",
  },
  {
    q: "Can I visit BSF's programs in action?",
    a: "We welcome site visits from potential partners, donors, and volunteers. Please write to info@bharatsportsfoundation.org to arrange a visit to one of our talent camps or training sessions.",
  },
];

const socials = [
  { icon: Instagram, href: "https://instagram.com/bharatsportsfoundation", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
      >
        <p className="font-syne font-semibold text-navy text-sm leading-snug">{q}</p>
        {open ? <ChevronUp size={18} className="text-gray-400 shrink-0" /> : <ChevronDown size={18} className="text-gray-400 shrink-0" />}
      </button>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="pb-5"
        >
          <p className="text-gray-500 text-sm leading-relaxed">{a}</p>
        </motion.div>
      )}
    </div>
  );
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      {/* HERO */}
      <section className="bg-navy pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <SectionLabel>Get In Touch</SectionLabel>
            <h1 className="font-syne font-bold text-5xl sm:text-6xl text-white mt-5 mb-5 leading-tight">
              <span className="block text-5xl sm:text-6xl lg:text-7xl">Building</span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl text-gradient">Champions</span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl">Through Partnership</span>
            </h1>
            <p className="text-white/60 text-xl max-w-xl leading-relaxed">
              Whether you want to donate, volunteer, partner, or simply learn more — we&apos;d love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SPLIT LAYOUT — CONTACT INFO + FORM */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Contact Info */}
            <FadeUp className="lg:col-span-2">
              <div className="space-y-10">
                <div>
                  <h2 className="font-syne font-bold text-2xl text-navy mb-6">Contact Information</h2>
                  <div className="space-y-5">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-lime/10 flex items-center justify-center shrink-0">
                        <Mail size={18} className="text-lime" />
                      </div>
                      <div>
                        <p className="font-semibold text-navy text-sm mb-0.5">Email</p>
                        <a href="mailto:info@bharatsportsfoundation.org" className="text-gray-500 text-sm hover:text-lime transition-colors">info@bharatsportsfoundation.org</a>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-lime/10 flex items-center justify-center shrink-0">
                        <Phone size={18} className="text-lime" />
                      </div>
                      <div>
                        <p className="font-semibold text-navy text-sm mb-0.5">Phone</p>
                        <a href="tel:+919876543210" className="text-gray-500 text-sm hover:text-lime transition-colors">+91 98765 43210</a>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-lime/10 flex items-center justify-center shrink-0">
                        <MapPin size={18} className="text-lime" />
                      </div>
                      <div>
                        <p className="font-semibold text-navy text-sm mb-0.5">Address</p>
                        <p className="text-gray-500 text-sm leading-relaxed">Bharat Sports Foundation<br />123 Sports Avenue, Koramangala<br />Bengaluru, Karnataka 560034</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-lime/10 flex items-center justify-center shrink-0">
                        <Clock size={18} className="text-lime" />
                      </div>
                      <div>
                        <p className="font-semibold text-navy text-sm mb-0.5">Office Hours</p>
                        <p className="text-gray-500 text-sm">Mon–Fri: 9:00 AM – 6:00 PM IST</p>
                        <p className="text-gray-400 text-xs mt-0.5">Closed on public holidays</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Specific contacts */}
                <div>
                  <h3 className="font-syne font-bold text-navy mb-4">Specific Enquiries</h3>
                  <div className="space-y-3">
                    {[
                      { label: "Donations & Giving", email: "donate@bharatsportsfoundation.org" },
                      { label: "Corporate Partnerships", email: "partnerships@bharatsportsfoundation.org" },
                      { label: "Volunteering", email: "volunteer@bharatsportsfoundation.org" },
                      { label: "Careers", email: "careers@bharatsportsfoundation.org" },
                      { label: "Athlete Nominations", email: "nominations@bharatsportsfoundation.org" },
                      { label: "Media & Press", email: "media@bharatsportsfoundation.org" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between py-2 border-b border-gray-50">
                        <span className="text-sm text-navy font-medium">{item.label}</span>
                        <a href={`mailto:${item.email}`} className="text-xs text-gray-400 hover:text-lime transition-colors">{item.email.split("@")[0]}@…</a>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Socials */}
                <div>
                  <h3 className="font-syne font-bold text-navy mb-4">Follow Us</h3>
                  <div className="flex gap-3">
                    {socials.map(({ icon: Icon, href, label }) => (
                      <a
                        key={label}
                        href={href}
                        aria-label={label}
                        className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:text-lime hover:border-lime/40 transition-all duration-200"
                      >
                        <Icon size={16} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </FadeUp>

            {/* Contact Form */}
            <FadeUp delay={0.2} className="lg:col-span-3">
              {submitted ? (
                <div className="bg-lime/5 border border-lime/20 rounded-3xl p-12 text-center h-full flex flex-col items-center justify-center">
                  <div className="w-16 h-16 bg-lime/10 rounded-full flex items-center justify-center mb-5">
                    <Mail size={28} className="text-lime" />
                  </div>
                  <h3 className="font-syne font-bold text-2xl text-navy mb-3">Message Sent!</h3>
                  <p className="text-gray-500 text-sm max-w-sm">We&apos;ve received your message and will get back to you within 24–48 hours. Thank you for reaching out.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-6 text-sm text-lime font-semibold hover:underline">Send another message</button>
                </div>
              ) : (
                <div className="bg-gray-50 rounded-3xl p-8">
                  <h2 className="font-syne font-bold text-2xl text-navy mb-6">Send Us a Message</h2>
                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">First Name *</label>
                      <input type="text" placeholder="Rahul" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">Last Name *</label>
                      <input type="text" placeholder="Sharma" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all" />
                    </div>
                  </div>
                  <div className="mb-5">
                    <label className="block text-sm font-semibold text-navy mb-2">Email Address *</label>
                    <input type="email" placeholder="rahul@example.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all" />
                  </div>
                  <div className="mb-5">
                    <label className="block text-sm font-semibold text-navy mb-2">Phone (Optional)</label>
                    <input type="tel" placeholder="+91 98765 43210" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all" />
                  </div>
                  <div className="mb-5">
                    <label className="block text-sm font-semibold text-navy mb-2">Reason for Contact *</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all text-gray-600">
                      <option>General Enquiry</option>
                      <option>Donation / Giving</option>
                      <option>Corporate Partnership</option>
                      <option>Volunteering</option>
                      <option>Careers</option>
                      <option>Athlete Nomination</option>
                      <option>Media / Press</option>
                    </select>
                  </div>
                  <div className="mb-7">
                    <label className="block text-sm font-semibold text-navy mb-2">Message *</label>
                    <textarea
                      rows={5}
                      placeholder="Tell us how we can help or how you'd like to get involved..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-lime/30 focus:border-lime/50 transition-all resize-none"
                    />
                  </div>
                  <button
                    onClick={() => setSubmitted(true)}
                    className="w-full py-4 bg-lime hover:bg-lime-dark text-navy font-bold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-lime/30 hover:-translate-y-0.5 text-sm flex items-center justify-center gap-2"
                  >
                    Send Message <ArrowRight size={16} />
                  </button>
                  <p className="text-xs text-gray-400 text-center mt-4">We respond within 24–48 hours. Your information is never shared.</p>
                </div>
              )}
            </FadeUp>
          </div>
        </div>
      </section>

      {/* MAP EMBED */}
      <section className="bg-bg">
        <FadeUp>
          <div className="w-full h-72 bg-gray-200 relative overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5983!2d77.6267!3d12.9352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU2JzA3LjAiTiA3N8KwMzcnMzYuMSJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="BSF Office Location"
            />
          </div>
        </FadeUp>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <SectionLabel>FAQ</SectionLabel>
            <SectionHeading className="mt-4">Frequently Asked Questions</SectionHeading>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="bg-gray-50 rounded-3xl px-8 py-2">
              {faqs.map((faq) => (
                <FAQItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
          </FadeUp>
          <FadeUp delay={0.3} className="text-center mt-10">
            <p className="text-gray-500 text-sm">
              Still have questions?{" "}
              <a href="mailto:info@bharatsportsfoundation.org" className="text-lime font-semibold hover:underline">
                Email us directly
              </a>
            </p>
          </FadeUp>
        </div>
      </section>

      {/* DONATION CTA STRIP */}
      <section className="py-16 bg-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <h2 className="font-syne font-bold text-3xl lg:text-4xl text-white mb-4">
              Ready to support India&apos;s athletes?
            </h2>
            <p className="text-white/60 mb-8">Every contribution, big or small, changes a life.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {["₹500", "₹1,000", "₹5,000", "₹10,000"].map((amount) => (
                <button
                  key={amount}
                  className="px-5 py-3 rounded-xl border border-white/20 text-white hover:border-lime hover:text-lime font-semibold text-sm transition-all duration-200 hover:bg-white/5"
                >
                  Donate {amount}
                </button>
              ))}
              <button className="px-5 py-3 rounded-xl bg-lime hover:bg-lime-dark text-navy font-bold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-lime/30 flex items-center gap-2 justify-center">
                Custom Amount <ArrowRight size={14} />
              </button>
            </div>
            <p className="text-white/30 text-xs mt-5">80G Tax Exemption available · FCRA Registered · 85% reaches athletes directly</p>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
