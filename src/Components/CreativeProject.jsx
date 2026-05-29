"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import vodlo from "../assets/project-vodlo.jpg";
import paaroti from "../assets/project-paaroti.jpg";
import kapils from "../assets/project-kapils.jpg";
import sandvik from "../assets/project-sandvik.jpg";
import hunterbay from "../assets/project-hunterbay.jpg";
import boutique from "../assets/project-boutique.jpg";

const PROJECTS = [
  { id: "1", brand: "Vodlo",      category: "Corporate Office", area: "5000 sqft", location: "Mumbai",    image: vodlo,     accent: "text-amber-600" },
  { id: "2", brand: "Paa Roti",   category: "Signature Restaurant", area: "5000 sqft", location: "Pune",    image: paaroti,   accent: "text-emerald-600" },
  { id: "3", brand: "Kapil's",    category: "Salon & Academy", area: "5000 sqft", location: "Delhi",        image: kapils,    accent: "text-rose-600" },
  { id: "4", brand: "Sandvik",    category: "Enterprise HQ",   area: "5000 sqft", location: "Bengaluru",    image: sandvik,   accent: "text-sky-600" },
  { id: "5", brand: "Hunter Bay", category: "Themed Cafe",     area: "3500 sqft", location: "Goa",          image: hunterbay, accent: "text-orange-600" },
  { id: "6", brand: "Atelier",    category: "Luxury Boutique", area: "4200 sqft", location: "Hyderabad",    image: boutique,  accent: "text-fuchsia-600" },
];

/* --------------------------- 3D Tilt Card --------------------------- */
const TiltCard = ({ project, index }) => {
  const ref = useRef(null);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 150, damping: 18 });

  const glareX = useTransform(mx, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(my, [0, 1], ["0%", "100%"]);

  const [hovered, setHovered] = useState(false);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
    setHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1200 }}
      className="group relative"
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative aspect-[4/5] w-full rounded-xl overflow-hidden cursor-pointer will-change-transform shadow-md hover:shadow-xl transition-shadow duration-500"
      >
        {/* shadow plate */}
        <div
          aria-hidden
          className="absolute -inset-2 -z-10 rounded-2xl bg-gradient-to-br from-gray-200 via-gray-100 to-gray-200 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        />

        {/* image */}
        <motion.img
          src={project.image}
          alt={`${project.brand} — ${project.category}`}
          loading="lazy"
          style={{ transform: "translateZ(30px)" }}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />

        {/* light overlay - white background style */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/30 to-transparent" />

        {/* glare */}
        <motion.div
          aria-hidden
          style={{
            background: `radial-gradient(circle at ${glareX.get?.() ?? "50%"} ${glareY.get?.() ?? "50%"}, rgba(255,255,255,0.4), transparent 50%)`,
          }}
          className="absolute inset-0 mix-blend-overlay pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />

        {/* minimal corner frames */}
        <span className="absolute top-2 left-2 w-4 h-4 border-t border-l border-gray-300 rounded-tl-md" />
        <span className="absolute top-2 right-2 w-4 h-4 border-t border-r border-gray-300 rounded-tr-md" />
        <span className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-gray-300 rounded-bl-md" />
        <span className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-gray-300 rounded-br-md" />

        {/* top meta */}
        <div
          style={{ transform: "translateZ(60px)" }}
          className="absolute top-3 left-3 right-3 flex items-center justify-between text-[9px] uppercase tracking-[0.3em]"
        >
          <span className={`px-2 py-0.5 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 text-gray-700 font-medium ${project.accent}`}>
            {project.category}
          </span>
          <span className="text-gray-500 font-medium tabular-nums text-[9px]">
            No. {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* brand name floating */}
        <motion.div
          style={{ transform: "translateZ(80px)" }}
          className="absolute inset-x-0 bottom-0 p-4 sm:p-5"
        >
          <div className="flex items-center gap-2 mb-1">
            <span className={`w-6 h-px bg-current ${project.accent}`} />
          </div>

          <h3
            className="text-gray-900 text-2xl sm:text-3xl font-light leading-none tracking-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {project.brand}
          </h3>

          <div className="mt-2 flex items-end justify-between">
            <div className="space-y-0.5">
              <div className="flex items-center gap-1 text-[10px] text-gray-500">
                <MapPin className="w-2.5 h-2.5" />
                <span>{project.location}</span>
              </div>
              <div className="text-[8px] tracking-[0.3em] uppercase text-gray-400">
                Area · {project.area}
              </div>
            </div>

            <motion.div
              animate={hovered ? { scale: 1.05, rotate: 45 } : { scale: 1, rotate: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center shadow-md"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.div>
          </div>

          {/* hover underline */}
          <div className="mt-3 h-px bg-gradient-to-r from-gray-300/0 via-gray-400/60 to-gray-300/0 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

/* ----------------------------- Section ----------------------------- */
const CreativeProjects = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
      {/* Subtle background pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[400px] w-[600px] rounded-full bg-amber-50 blur-[100px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-gray-50 blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-8">
        {/* Header - minimal */}
        <div className="mb-10 sm:mb-14 text-center max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-200 bg-gray-50"
          >
            <span className="text-[9px] sm:text-[10px] tracking-[0.4em] uppercase text-gray-600 font-medium">
              Our Portfolio
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-gray-900 text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.02em] leading-[1.1]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Some{" "}
            <span
              className="italic font-medium"
              style={{
                background: "linear-gradient(135deg, #d97706 0%, #dc2626 50%, #db2777 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Creative
            </span>
            <br />
            <span className="font-light">Projects.</span>
          </motion.h2>
        </div>

        {/* 3D Gallery Grid - minimal gap */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {PROJECTS.map((p, i) => (
            <TiltCard key={p.id} project={p} index={i} />
          ))}
        </div>

        {/* Footer strip - minimal */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 sm:mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-100"
        >
          <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400">
            {PROJECTS.length} Featured · 120+ Delivered
          </p>
          <a
            href="/projects"
            className="group inline-flex items-center gap-2 text-gray-700 text-[10px] tracking-[0.3em] uppercase font-medium hover:text-amber-600 transition-colors"
          >
            View Full Portfolio
            <span className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center group-hover:border-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-all duration-500">
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:rotate-45 transition-transform duration-500" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CreativeProjects;