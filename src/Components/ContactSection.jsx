import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Globe, Mail, MapPin, ArrowUpRight, Sparkles } from "lucide-react";
import contact1 from "../assets/contact-1.jpg";
import contact2 from "../assets/contact-2.jpg";
import contact3 from "../assets/contact-3.jpg";

const ease = [0.76, 0, 0.24, 1];

const details = [
  { icon: Phone, label: "Call", value: "(+91) 70202 32353", sub: "Mon — Sat · 10am to 7pm" },
  { icon: Mail, label: "Mail", value: "studio@factorysales.in", sub: "Replies within 24 hours" },
  { icon: Globe, label: "Web", value: "www.factorysales.in", sub: "Catalogue & lookbook" },
  { icon: MapPin, label: "Studio", value: "705 Ekunj, Balewadi, Pune", sub: "411045 · India" },
];

function Field({ label, name, value, onChange, type = "text", textarea }) {
  const cls =
    "peer block w-full border-b border-gray-200 bg-transparent px-0 pb-2 pt-5 text-base text-gray-900 placeholder-transparent outline-none transition-colors duration-500 focus:border-red-500";
  return (
    <label className="relative block">
      {textarea ? (
        <textarea name={name} value={value} onChange={onChange} rows={2} placeholder={label} className={cls + " resize-none"} />
      ) : (
        <input type={type} name={name} value={value} onChange={onChange} placeholder={label} className={cls} />
      )}
      <span className="pointer-events-none absolute left-0 top-1 text-[10px] uppercase tracking-[0.32em] text-gray-400 transition-all duration-300 peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-placeholder-shown:tracking-normal peer-placeholder-shown:normal-case peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-[0.32em] peer-focus:text-red-500">
        {label}
      </span>
    </label>
  );
}

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
  };

  return (
    <section className="relative overflow-hidden bg-white py-12 md:py-16">
      {/* Subtle background pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -top-40 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-red-50 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header - minimal spacing */}
        <div className="mb-8 flex flex-col items-start gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
              className="mb-3 inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[10px] uppercase tracking-[0.35em] text-red-600"
            >
              <Sparkles className="h-3 w-3 text-red-500" />
              Let's collaborate
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease }}
              className="font-display text-4xl font-light leading-[0.95] tracking-tight text-gray-900 md:text-5xl lg:text-6xl"
            >
              Get in{" "}
              <span className="italic text-red-500">
                touch
                <span className="text-gray-300">.</span>
              </span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease, delay: 0.15 }}
            className="max-w-sm text-sm leading-relaxed text-gray-500"
          >
            From a single sample to a 10,000-piece factory order — share the brief and
            our studio responds within <span className="text-gray-900 font-medium">48 hours</span>.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: image collage - smaller */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease }}
            className="relative lg:col-span-5"
          >
            <div className="relative">
              {/* Main image - smaller */}
              <div className="group relative aspect-[4/5] overflow-hidden rounded-xl">
                <img
                  src={contact1}
                  alt="Our factory"
                  loading="lazy"
                  width={1280}
                  height={896}
                  className="h-full w-full object-cover transition-transform duration-[1800ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[9px] uppercase tracking-[0.35em] text-red-400">01 — The Factory</p>
                  <p className="mt-0.5 font-display text-lg text-white">10,000 sq.ft of craft</p>
                </div>
                {/* corner ticks */}
                <span className="absolute left-3 top-3 h-4 w-4 border-l border-t border-white/40" />
                <span className="absolute right-3 top-3 h-4 w-4 border-r border-t border-white/40" />
              </div>

              {/* Floating small images - smaller */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease, delay: 0.3 }}
                className="absolute -bottom-6 -left-3 hidden h-32 w-28 overflow-hidden rounded-lg border-4 border-white shadow-xl md:block"
              >
                <img src={contact2} alt="Stitching" loading="lazy" width={1280} height={896} className="h-full w-full object-cover" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: 8 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 5 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease, delay: 0.45 }}
                className="absolute -right-4 top-8 hidden h-32 w-28 overflow-hidden rounded-lg border-4 border-white shadow-xl md:block"
              >
                <img src={contact3} alt="Stock" loading="lazy" width={1280} height={896} className="h-full w-full object-cover" />
              </motion.div>

              {/* Stat badge - smaller */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease, delay: 0.5 }}
                className="absolute -right-2 bottom-4 hidden rounded-xl border border-gray-200 bg-white/90 px-3 py-2 shadow-lg backdrop-blur md:block"
              >
                <p className="font-display text-2xl text-gray-900">
                  12<span className="text-red-500">+</span>
                </p>
                <p className="text-[8px] uppercase tracking-[0.3em] text-gray-500">Years in craft</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: form card - smaller */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease, delay: 0.15 }}
              className="relative overflow-hidden rounded-xl border border-gray-100 bg-white p-5 shadow-lg md:p-7"
            >
              {/* subtle glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-red-100/50 blur-2xl" />

              <div className="flex items-center justify-between">
                <p className="text-[10px] uppercase tracking-[0.35em] text-gray-400">— Enquiry form</p>
                <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400">Reply in 48h</p>
              </div>

              <form onSubmit={submit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Your name" name="name" value={form.name} onChange={handle} />
                  <Field label="Email address" name="email" type="email" value={form.email} onChange={handle} />
                </div>
                <Field label="Phone (optional)" name="phone" value={form.phone} onChange={handle} />
                <Field label="Tell us about your order" name="message" textarea value={form.message} onChange={handle} />

                <div className="flex flex-col items-start justify-between gap-4 pt-3 sm:flex-row sm:items-center">
                  <p className="text-[10px] leading-relaxed text-gray-400">
                    By sending you agree to our <span className="text-gray-600 underline-offset-4 hover:underline">privacy terms</span>.
                  </p>
                  <button
                    type="submit"
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-red-600 px-5 py-2.5 text-[10px] uppercase tracking-[0.32em] text-white shadow-md transition-all duration-500 hover:bg-red-500"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    Send enquiry
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </form>
            </motion.div>

            {/* Contact details - smaller */}
            <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-gray-100 bg-gray-50 sm:grid-cols-2">
              {details.map((d, i) => {
                const Icon = d.icon;
                return (
                  <motion.div
                    key={d.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, ease, delay: 0.2 + i * 0.08 }}
                    className="group relative flex items-start gap-3 bg-white p-4 transition-colors duration-500 hover:bg-gray-50"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 text-red-500 transition-all duration-500 group-hover:border-red-300 group-hover:bg-red-50">
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[9px] uppercase tracking-[0.32em] text-gray-400">{d.label}</p>
                      <p className="mt-0.5 truncate font-display text-sm text-gray-900">{d.value}</p>
                      <p className="mt-0.5 text-[10px] text-gray-400">{d.sub}</p>
                    </div>
                    <ArrowUpRight className="absolute right-3 top-3 h-3 w-3 text-gray-300 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-500" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}