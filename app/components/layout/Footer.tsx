import Link from "next/link";
import { Trophy, Instagram, Youtube, Twitter, Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  "Foundation": [
    { label: "About Us", href: "/" },
    { label: "What We Do", href: "/what-we-do" },
    { label: "Our Impact", href: "/what-we-do#impact" },
    { label: "Programs", href: "/what-we-do#programs" },
  ],
  "Get Involved": [
    { label: "Volunteer", href: "/volunteer" },
    { label: "Partner With Us", href: "/partner" },
    { label: "Careers", href: "/careers" },
    { label: "Donate", href: "/contact" },
  ],
  "Resources": [
    { label: "Blog", href: "/blog" },
    { label: "Resource Library", href: "/resources" },
    { label: "Success Stories", href: "/what-we-do#stories" },
    { label: "Events", href: "/#events" },
  ],
  "Connect": [
    { label: "Contact Us", href: "/contact" },
    { label: "FAQ", href: "/contact#faq" },
    { label: "Media Kit", href: "/resources" },
    { label: "Newsletter", href: "/blog#newsletter" },
  ],
};

const socials = [
  { icon: Instagram, href: "https://instagram.com/bharatsportsfoundation", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-lime flex items-center justify-center">
                <Trophy size={22} className="text-navy" />
              </div>
              <div>
                <span className="block font-syne font-bold text-base">BHARAT SPORTS</span>
                <span className="block text-lime text-xs tracking-widest">FOUNDATION</span>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Nurturing grassroots talent, building champions, and transforming lives through the power of sport across India since our founding.
            </p>
            <div className="space-y-2 text-sm text-white/50">
              <div className="flex items-center gap-2"><Mail size={14} className="text-lime shrink-0" /><span>info@bharatsportsfoundation.org</span></div>
              <div className="flex items-center gap-2"><Phone size={14} className="text-lime shrink-0" /><span>+91 98765 43210</span></div>
              <div className="flex items-center gap-2"><MapPin size={14} className="text-lime shrink-0" /><span>Bengaluru, Karnataka, India</span></div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-syne font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">{category}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-white/60 hover:text-lime transition-colors duration-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">© 2025 Bharat Sports Foundation. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:text-lime hover:border-lime/50 transition-all duration-300"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
