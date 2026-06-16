"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Trophy, ChevronDown } from "lucide-react";
import Image from "next/image";
import bsfLogo from "@/assets/bsf_logo-removebg-preview.png";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "What We Do", href: "/what-we-do" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
  {
    label: "Get Involved",
    href: "#",
    children: [
      { label: "Volunteer", href: "/volunteer" },
      { label: "Partner With Us", href: "/partner" },
      { label: "Careers", href: "/careers" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass shadow-lg" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
         <div className="relative w-12 h-12 flex items-center justify-center">
  <Image
    src={bsfLogo}
    alt="BSF Logo"
    fill
    className="object-contain"
    priority
  />
</div>
          <div className="leading-tight">
            <span className="block text-white font-syne font-bold text-sm">BHARAT SPORTS</span>
            <span className="block text-lime text-xs font-medium tracking-widest">FOUNDATION</span>
          </div>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) =>
            link.children ? (
              <li key={link.label} className="relative" onMouseEnter={() => setDropdown(link.label)} onMouseLeave={() => setDropdown(null)}>
                <button className="flex items-center gap-1 px-4 py-2 text-white/80 hover:text-lime font-medium text-sm transition-colors duration-200">
                  {link.label} <ChevronDown size={14} />
                </button>
                <AnimatePresence>
                  {dropdown === link.label && (
                    <motion.ul
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute top-full left-0 mt-1 w-44 glass-card rounded-xl overflow-hidden shadow-2xl border border-white/10"
                    >
                      {link.children.map((child) => (
                        <li key={child.label}>
                          <Link href={child.href} className="block px-4 py-3 text-white/80 hover:text-lime hover:bg-white/5 text-sm transition-all duration-150">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
            ) : (
              <li key={link.label}>
                <Link href={link.href} className="px-4 py-2 text-white/80 hover:text-lime font-medium text-sm transition-colors duration-200 block">
                  {link.label}
                </Link>
              </li>
            )
          )}
        </ul>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/volunteer" className="text-sm text-white/70 hover:text-white transition-colors px-3 py-2">
            Volunteer
          </Link>
          <Link
            href="/contact"
            className="px-5 py-2.5 bg-lime hover:bg-lime-dark text-navy font-semibold text-sm rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-lime/30 hover:-translate-y-0.5"
          >
            Donate Now
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="lg:hidden text-white p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-white/10"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label}>
                    <p className="px-3 py-2 text-white/50 text-xs uppercase tracking-wider">{link.label}</p>
                    {link.children.map((child) => (
                      <Link key={child.label} href={child.href} onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-white/80 hover:text-lime text-sm transition-colors">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 text-white/80 hover:text-lime font-medium transition-colors">
                    {link.label}
                  </Link>
                )
              )}
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="mt-3 w-full text-center px-5 py-3 bg-lime text-navy font-semibold text-sm rounded-xl">
                Donate Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
