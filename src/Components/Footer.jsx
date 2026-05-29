"use client";

import { motion } from "framer-motion";
import { 
  ArrowUpRight, 
  Phone,
  Mail,
  MapPin,
  Sparkles
} from "lucide-react";

// ✨ Custom SVG Social Icons (कभी error नहीं देगा)
const InstagramIcon = () => (
  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12" rx="1.5"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02v-6.5L15.5 11.75l-5.75 3.27z"/>
  </svg>
);

const footerLinks = {
  company: [
    { name: "About Us", href: "#about" },
    { name: "Our Work", href: "#projects" },
    { name: "Services", href: "#services" },
    { name: "Blog", href: "#" },
    { name: "Careers", href: "#" },
  ],
  services: [
    { name: "Residential Interior", href: "#" },
    { name: "Commercial Interior", href: "#" },
    { name: "Bulk Furniture", href: "#" },
    { name: "Turnkey Projects", href: "#" },
    { name: "Consultation", href: "#" },
  ],
};

const socialIcons = [
  { icon: InstagramIcon, href: "#", label: "Instagram" },
  { icon: FacebookIcon, href: "#", label: "Facebook" },
  { icon: TwitterIcon, href: "#", label: "Twitter" },
  { icon: LinkedinIcon, href: "#", label: "LinkedIn" },
  { icon: YoutubeIcon, href: "#", label: "YouTube" },
];

const contactInfo = [
  { icon: Phone, text: "(+91) 70202 32353", sub: "Mon-Sat, 10AM-7PM" },
  { icon: Mail, text: "studio@royalinteriors.in", sub: "Replies within 24h" },
  { icon: MapPin, text: "705 Ekunj, Balewadi, Pune", sub: "411045, India" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#0a0a0a] to-black">
      {/* Premium gradient overlays */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-amber-500/5 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-red-500/5 blur-[100px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-amber-400/5 blur-[100px]" />
      </div>

      {/* Gold foil texture line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-16 lg:pt-24">
        
        {/* Top Section with Logo */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-amber-500" />
                <span className="text-xs uppercase tracking-[0.35em] text-amber-500">Est. 2002</span>
              </div>
              <h2 className="mt-6 font-display text-4xl tracking-tight text-white lg:text-5xl">
                ROYAL
                <br />
                <span className="text-amber-500">INTERIORS</span>
                <br />
                <span className="text-lg font-light text-white/60">& DÉCOR</span>
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/50">
                Crafting timeless spaces that reflect elegance, functionality, 
                and the unique personality of every client since 2002.
              </p>
              
              {/* Social Links */}
              <div className="mt-8 flex gap-3">
                {socialIcons.map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + i * 0.05 }}
                      whileHover={{ y: -3, scale: 1.05 }}
                      className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 transition-all duration-300 hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-400"
                    >
                      <Icon className="h-4 w-4" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Quick Links - Company */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <h3 className="mb-6 text-[11px] font-bold uppercase tracking-[0.35em] text-amber-500">
                Company
              </h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-white/50 transition-colors duration-300 hover:text-white"
                    >
                      <span className="h-px w-0 bg-amber-500 transition-all duration-300 group-hover:w-4" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Quick Links - Services */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h3 className="mb-6 text-[11px] font-bold uppercase tracking-[0.35em] text-amber-500">
                Services
              </h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-white/50 transition-colors duration-300 hover:text-white"
                    >
                      <span className="h-px w-0 bg-amber-500 transition-all duration-300 group-hover:w-4" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <h3 className="mb-6 text-[11px] font-bold uppercase tracking-[0.35em] text-amber-500">
                Contact
              </h3>
              <div className="space-y-4">
                {contactInfo.map((info, i) => {
                  const Icon = info.icon;
                  return (
                    <div key={i} className="group flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-amber-500 transition-all duration-300 group-hover:border-amber-500/50 group-hover:bg-amber-500/10">
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <p className="text-xs text-white">{info.text}</p>
                        <p className="text-[10px] text-white/40">{info.sub}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Newsletter Signup */}
              <div className="mt-6">
                <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-white/40">
                  Subscribe to our newsletter
                </p>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="flex-1 border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/30 focus:border-amber-500/50 focus:outline-none"
                  />
                  <button className="group border border-l-0 border-white/10 bg-amber-500 px-3 text-black transition-all duration-500 hover:bg-amber-400">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Divider with ornament */}
        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>
          <div className="relative flex justify-center">
            <div className="flex items-center gap-3 bg-black px-4">
              <span className="h-px w-6 bg-amber-500" />
              <Sparkles className="h-3 w-3 text-amber-500" />
              <span className="h-px w-6 bg-amber-500" />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} ROYAL INTERIORS & DÉCOR. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-white/40 transition-colors hover:text-amber-500">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-white/40 transition-colors hover:text-amber-500">
              Terms of Service
            </a>
            <a href="#" className="text-xs text-white/40 transition-colors hover:text-amber-500">
              Cookies
            </a>
          </div>
          <p className="text-xs text-white/30">
            Crafted with <span className="text-red-500">♥</span> in Pune
          </p>
        </div>

        {/* Back to Top Button */}
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          whileHover={{ y: -5, scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="group fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-amber-500 shadow-lg transition-all duration-500 hover:bg-amber-400"
        >
          <span className="text-xl font-bold text-black transition-transform duration-500 group-hover:-translate-y-1">↑</span>
        </motion.button>
      </div>
    </footer>
  );
}