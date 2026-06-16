"use client";
import { motion, useInView } from "framer-motion";
import { useRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

// Fade-up reveal
export function FadeUp({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Section label
export function SectionLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-lime/10 text-lime border border-lime/20", className)}>
      {children}
    </span>
  );
}

// Section heading
export function SectionHeading({ children, className = "", light = false }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <h2 className={cn("font-syne font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight", light ? "text-white" : "text-navy", className)}>
      {children}
    </h2>
  );
}

// Stat card
export function StatCard({ value, label, suffix = "" }: { value: string; label: string; suffix?: string }) {
  return (
    <div className="text-center">
      <div className="font-syne font-bold text-4xl lg:text-5xl text-lime mb-1">{value}{suffix}</div>
      <div className="text-white/60 text-sm font-medium">{label}</div>
    </div>
  );
}

// Button
export function Button({ children, variant = "primary", className = "", href, onClick }: {
  children: ReactNode; variant?: "primary" | "secondary" | "outline"; className?: string; href?: string; onClick?: () => void;
}) {
  const base = "inline-flex items-center justify-center gap-2 font-semibold text-sm rounded-xl px-6 py-3 transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-lime/50";
  const variants = {
    primary: "bg-lime hover:bg-lime-dark text-navy shadow-lg shadow-lime/20 hover:shadow-lime/40",
    secondary: "bg-navy hover:bg-navy-light text-white shadow-lg",
    outline: "border border-current text-lime hover:bg-lime/10",
  };
  const cls = cn(base, variants[variant], className);
  if (href) return <a href={href} className={cls}>{children}</a>;
  return <button onClick={onClick} className={cls}>{children}</button>;
}

// Card
export function Card({ children, className = "", hover = true }: { children: ReactNode; className?: string; hover?: boolean }) {
  return (
    <div className={cn("bg-white rounded-2xl border border-gray-100 p-6 shadow-sm", hover && "hover:shadow-lg hover:-translate-y-1 transition-all duration-300", className)}>
      {children}
    </div>
  );
}
