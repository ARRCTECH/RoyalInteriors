import React,{ useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import slide1 from "../assets/slide-1.jpg";
import slide2 from "../assets/slider-5.jpg";
import slide3 from "../assets/slider-6.jpg";
import slide4 from "../assets/slider-7.jpg";

const slides = [
  {
    number: "01",
    title: "Metropolitan",
    accent: "Living",
    subtitle: "Contemporary Elegance",
    description:
      "Sophisticated urban spaces designed for modern living. Clean lines, premium materials, quiet luxury rendered with intent.",
    location: "MANHATTAN \u00B7 NY",
    year: "MMXXIV",
    image: slide1,
  },
  {
    number: "02",
    title: "Coastal",
    accent: "Sanctuary",
    subtitle: "Beachfront Paradise",
    description:
      "Light-filled interiors celebrating the horizon. Serene spaces where coastal charm meets sun-bleached luxury.",
    location: "IBIZA \u00B7 ES",
    year: "MMXXIII",
    image: slide2,
  },
  {
    number: "03",
    title: "Minimalist",
    accent: "Reverie",
    subtitle: "Essential Design",
    description:
      "Curated minimalism — every element earns its place. Understated elegance, oak warmth, sculptural restraint.",
    location: "KYOTO \u00B7 JP",
    year: "MMXXIV",
    image: slide3,
  },
  {
    number: "04",
    title: "Heritage",
    accent: "Estate",
    subtitle: "Timeless Composition",
    description:
      "Classical proportions reimagined for contemporary life. Hand-finished stone, gilt detail, quiet authority.",
    location: "PROVENCE \u00B7 FR",
    year: "MMXXII",
    image: slide4,
  },
];

const ritualLines = [
  "A single space.",
  "Ancient craft inside.",
  "Six materials.",
  "Centuries of detail.",
];

/* ─────────────────────────────  PRELOADER  ───────────────────────────── */
function Preloader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, [onDone]);

  return React.createElement(
    motion.div,
    {
      className: "fixed inset-0 z-[100] flex items-center justify-center",
      style: { background: "linear-gradient(135deg, #000000 0%, #1a1a00 100%)" },
      initial: { opacity: 1 },
      exit: { opacity: 0, transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } },
    },
    React.createElement(
      "div",
      { className: "flex flex-col items-center" },
      React.createElement(
        motion.h1,
        {
          className:
            "font-display text-3xl md:text-5xl tracking-[0.5em] md:tracking-[0.6em] pl-[0.5em] md:pl-[0.6em]",
          style: { color: "#FFD700", textShadow: "0 0 20px rgba(255, 215, 0, 0.3)" },
          initial: { opacity: 0, letterSpacing: "0.2em" },
          animate: { opacity: 1, letterSpacing: "0.6em" },
          transition: { duration: 1.6, ease: [0.76, 0, 0.24, 1] },
        },
        "ROYAL INTERIORS"
      ),
      React.createElement(motion.div, {
        className: "mt-6 h-px",
        style: { background: "linear-gradient(90deg, transparent, #FFD700, transparent)" },
        initial: { width: 0 },
        animate: { width: "8rem" },
        transition: { duration: 1.8, delay: 0.4, ease: [0.76, 0, 0.24, 1] },
      }),
      React.createElement(
        motion.p,
        {
          className: "mt-6 text-[10px] tracking-[0.45em]",
          style: { color: "rgba(255, 215, 0, 0.7)" },
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 1, delay: 1 },
        },
        "PREPARING YOUR RITUAL\u2026"
      )
    )
  );
}

/* ─────────────────────────────  RITUAL SEQUENCE  ───────────────────────────── */
function RitualLines() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % (ritualLines.length + 1)), 1800);
    return () => clearInterval(t);
  }, []);

  return React.createElement(
    "div",
    { className: "relative flex h-[7.5rem] items-center justify-center md:h-[9rem]" },
    React.createElement(
      AnimatePresence,
      { mode: "wait" },
      i < ritualLines.length
        ? React.createElement(
            motion.p,
            {
              key: i,
              className:
                "font-display text-3xl md:text-5xl lg:text-6xl italic tracking-wide text-center",
              style: { color: "#FFD700", textShadow: "0 0 15px rgba(255, 215, 0, 0.3)" },
              initial: { opacity: 0, y: 24, filter: "blur(8px)" },
              animate: { opacity: 1, y: 0, filter: "blur(0px)" },
              exit: { opacity: 0, y: -24, filter: "blur(8px)" },
              transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] },
            },
            ritualLines[i]
          )
        : React.createElement(
            motion.p,
            {
              key: "cta",
              className:
                "font-display text-3xl md:text-5xl lg:text-6xl tracking-[0.2em]",
              style: { color: "#FFD700", textShadow: "0 0 20px rgba(255, 215, 0, 0.5)" },
              initial: { opacity: 0, y: 24, filter: "blur(8px)" },
              animate: { opacity: 1, y: 0, filter: "blur(0px)" },
              exit: { opacity: 0, y: -24, filter: "blur(8px)" },
              transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] },
            },
            "ENTER"
          )
    )
  );
}

/* ─────────────────────────────  HERO STAGE  ───────────────────────────── */
function HeroStage() {
  const [index, setIndex] = useState(0);
  const active = slides[index];

  useEffect(() => {
    const t = setInterval(() => setIndex((p) => (p + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, []);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 60, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 60, damping: 18 });
  const tz = useSpring(0, { stiffness: 60, damping: 18 });

  const stageRef = useRef(null);
  function onMove(e) {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    mx.set(0);
    my.set(0);
    tz.set(0);
  }

  return React.createElement(
    "section",
    { className: "relative min-h-screen overflow-hidden", style: { background: "#000000" } },
    // Yellow gradient ambient atmosphere
    React.createElement(motion.div, {
      "aria-hidden": true,
      className:
        "pointer-events-none absolute -top-40 left-1/2 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full",
      style: {
        background: "radial-gradient(circle, rgba(255, 215, 0, 0.15), transparent 65%)",
        filter: "blur(40px)",
      },
      animate: { scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] },
      transition: { duration: 9, repeat: Infinity, ease: "easeInOut" },
    }),
    React.createElement("div", {
      "aria-hidden": true,
      className: "absolute inset-0 grain opacity-[0.03] mix-blend-overlay",
    }),
    // Yellow gradient overlay on whole section
    React.createElement("div", {
      "aria-hidden": true,
      className: "absolute inset-0 pointer-events-none",
      style: {
        background: "radial-gradient(circle at 50% 50%, rgba(255, 215, 0, 0.08), transparent 70%)",
      },
    }),
    React.createElement(
      "header",
      { className: "relative z-30 flex items-center justify-between px-6 py-6 md:px-12 md:py-8" },
      React.createElement(
        "span",
        { className: "font-display text-lg tracking-[0.4em]", style: { color: "#FFD700" } },
        "R \u00B7 I"
      ),
      React.createElement(
        "nav",
        { className: "hidden md:flex items-center gap-12 text-[10px] tracking-[0.4em]" },
        ["ATELIER", "COLLECTION", "JOURNAL", "CONTACT"].map((t) =>
          React.createElement(
            "a",
            { 
              key: t, 
              href: "#", 
              className: "transition-colors hover:text-yellow-400",
              style: { color: "rgba(255, 215, 0, 0.7)" }
            },
            t
          )
        )
      ),
      React.createElement(
        "span",
        { className: "text-[10px] tracking-[0.4em]", style: { color: "rgba(255, 215, 0, 0.5)" } },
        "EST \u00B7 MMXII"
      )
    ),
    React.createElement(
      "div",
      {
        ref: stageRef,
        onMouseMove: onMove,
        onMouseLeave: onLeave,
        className:
          "perspective-stage relative mx-auto flex max-w-[1500px] flex-col items-center px-6 pb-32 pt-6 md:px-12",
      },
      React.createElement(
        motion.div,
        {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.2, duration: 1, ease: [0.76, 0, 0.24, 1] },
          className: "flex items-center gap-4 text-[10px] tracking-[0.5em]",
        },
        React.createElement("span", { className: "h-px w-10", style: { background: "rgba(255, 215, 0, 0.5)" } }),
        React.createElement("span", { style: { color: "rgba(255, 215, 0, 0.7)" } }, "BESPOKE RESIDENTIAL DESIGN"),
        React.createElement("span", { className: "h-px w-10", style: { background: "rgba(255, 215, 0, 0.5)" } })
      ),
      React.createElement(
        "div",
        { className: "mt-8 w-full" },
        React.createElement(RitualLines, null)
      ),
      React.createElement(
        motion.div,
        {
          className: "preserve-3d relative mt-4 aspect-[16/10] w-full max-w-5xl",
          style: { rotateX: rx, rotateY: ry },
        },
        // Back yellow gradient frame
        React.createElement(motion.div, {
          "aria-hidden": true,
          className: "absolute inset-6 rounded-sm",
          style: {
            transform: "translateZ(-80px)",
            background: "linear-gradient(135deg, rgba(255, 215, 0, 0.3), rgba(255, 215, 0, 0.1))",
            opacity: 0.3,
            filter: "blur(30px)",
          },
        }),
        // Floating yellow gradient plate
        React.createElement(motion.div, {
          "aria-hidden": true,
          className:
            "absolute -left-10 top-10 hidden h-32 w-32 rounded-full md:block",
          style: { 
            transform: "translateZ(90px)",
            border: "1px solid rgba(255, 215, 0, 0.3)",
            background: "radial-gradient(circle, rgba(255, 215, 0, 0.2), transparent)"
          },
          animate: { rotate: 360 },
          transition: { duration: 60, repeat: Infinity, ease: "linear" },
        }),
        React.createElement(motion.div, {
          "aria-hidden": true,
          className:
            "absolute -right-8 bottom-6 hidden h-40 w-px md:block",
          style: { 
            transform: "translateZ(120px)",
            background: "linear-gradient(to bottom, transparent, rgba(255, 215, 0, 0.5), transparent)"
          },
        }),
        React.createElement(
          "div",
          { className: "relative h-full w-full overflow-hidden rounded-sm", style: { boxShadow: "0 20px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255, 215, 0, 0.2)" } },
          React.createElement(
            AnimatePresence,
            { mode: "sync" },
            React.createElement(motion.img, {
              key: active.image,
              src: active.image,
              alt: `${active.title} ${active.accent}`,
              className: "absolute inset-0 h-full w-full object-cover",
              initial: { opacity: 0, scale: 1.08 },
              animate: { opacity: 1, scale: 1 },
              exit: { opacity: 0, scale: 1.02 },
              transition: { duration: 1.6, ease: [0.76, 0, 0.24, 1] },
            })
          ),
          // Dark gradient overlay with yellow tint
          React.createElement("div", {
            "aria-hidden": true,
            className: "pointer-events-none absolute inset-0",
            style: { background: "linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(255,215,0,0.1) 100%)" },
          }),
          React.createElement(
            "div",
            { className: "absolute inset-0 flex flex-col justify-end p-8 md:p-12" },
            React.createElement(
              AnimatePresence,
              { mode: "wait" },
              React.createElement(
                motion.div,
                {
                  key: active.number,
                  initial: { opacity: 0, y: 18 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, y: -18 },
                  transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
                  className: "flex flex-col gap-3",
                },
                React.createElement(
                  "span",
                  { className: "text-[10px] tracking-[0.5em]", style: { color: "rgba(255, 215, 0, 0.9)" } },
                  `${active.number} \u00B7 ${active.subtitle.toUpperCase()}`
                ),
                React.createElement(
                  "h2",
                  { className: "font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95]" },
                  React.createElement(
                    "span",
                    { className: "text-white" },
                    `${active.title} `
                  ),
                  React.createElement(
                    "span",
                    { className: "italic", style: { color: "#FFD700", textShadow: "0 0 10px rgba(255, 215, 0, 0.3)" } },
                    active.accent
                  )
                ),
                React.createElement(
                  "div",
                  { className: "mt-3 flex items-center gap-6 text-[10px] tracking-[0.4em]" },
                  React.createElement("span", { style: { color: "rgba(255, 255, 255, 0.6)" } }, active.location),
                  React.createElement("span", { className: "h-px w-10", style: { background: "rgba(255, 215, 0, 0.4)" } }),
                  React.createElement("span", { style: { color: "rgba(255, 255, 255, 0.6)" } }, active.year)
                )
              )
            )
          )
        ),
        // Floating index pill
        React.createElement(
          motion.div,
          {
            className:
              "absolute -right-4 -top-4 hidden items-center gap-3 rounded-full px-5 py-2 backdrop-blur md:flex",
            style: { 
              transform: "translateZ(140px)",
              border: "1px solid rgba(255, 215, 0, 0.3)",
              background: "rgba(0, 0, 0, 0.6)"
            },
          },
          React.createElement("span", { className: "h-1.5 w-1.5 rounded-full animate-pulse", style: { background: "#FFD700" } }),
          React.createElement(
            "span",
            { className: "text-[10px] tracking-[0.4em]", style: { color: "rgba(255, 215, 0, 0.8)" } },
            `${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`
          )
        )
      ),
      // Thumbnail rail
      React.createElement(
        "div",
        { className: "mt-10 grid w-full max-w-5xl grid-cols-4 gap-3 md:gap-5" },
        slides.map((s, i) => {
          const isActive = i === index;
          return React.createElement(
            "button",
            {
              key: s.number,
              onClick: () => setIndex(i),
              className: "group preserve-3d relative aspect-[4/3] overflow-hidden rounded-sm",
              style: { perspective: "800px" },
            },
            React.createElement(
              motion.div,
              {
                className: "absolute inset-0",
                animate: {
                  rotateY: isActive ? 0 : i < index ? 14 : -14,
                  scale: isActive ? 1 : 0.94,
                },
                transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
              },
              React.createElement("img", {
                src: s.image,
                alt: s.title,
                className: "h-full w-full object-cover",
              }),
              React.createElement("div", {
                className: `absolute inset-0 transition-opacity duration-700 ${
                  isActive ? "bg-black/0" : "bg-black/70"
                }`,
              }),
              React.createElement(
                "div",
                { className: "absolute inset-x-0 bottom-0 flex items-center justify-between p-3" },
                React.createElement(
                  "span",
                  {
                    className: `text-[9px] tracking-[0.4em] ${
                      isActive ? "text-yellow-400" : "text-yellow-600"
                    }`,
                  },
                  s.number
                ),
                React.createElement(
                  "span",
                  {
                    className: `font-display text-sm md:text-base ${
                      isActive ? "text-white" : "text-gray-400"
                    }`,
                  },
                  s.title
                )
              )
            ),
            isActive &&
              React.createElement(motion.span, {
                layoutId: "active-rail",
                className: "absolute -bottom-1 left-0 h-px w-full",
                style: { background: "#FFD700" },
              })
          );
        })
      )
    )
  );
}

/* ─────────────────────────────  CHAPTER SECTION  ───────────────────────────── */
function ChapterSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return React.createElement(
    "section",
    {
      ref: ref,
      className: "relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-32",
      style: { background: "#000000" },
    },
    // Yellow gradient glow
    React.createElement("div", {
      "aria-hidden": true,
      className: "absolute inset-0 pointer-events-none",
      style: {
        background: "radial-gradient(circle at center, rgba(255, 215, 0, 0.08), transparent 70%)",
      },
    }),
    React.createElement(
      motion.div,
      {
        style: { y, opacity },
        className: "flex flex-col items-center gap-12 text-center",
      },
      React.createElement(
        "span",
        { className: "text-[10px] tracking-[0.5em]", style: { color: "rgba(255, 215, 0, 0.6)" } },
        "WATCH SPACE TRANSFORM"
      ),
      React.createElement(
        "div",
        { className: "font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05]" },
        ["Draft.", "Refine.", "Inhabit."].map((w, i) =>
          React.createElement(
            motion.span,
            {
              key: w,
              className: "mx-3 inline-block italic",
              style: { color: "#FFD700", textShadow: "0 0 15px rgba(255, 215, 0, 0.3)" },
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 1, delay: i * 0.25, ease: [0.76, 0, 0.24, 1] },
            },
            w
          )
        )
      ),
      React.createElement(
        "p",
        { className: "max-w-md font-display text-2xl md:text-3xl italic", style: { color: "rgba(255, 255, 255, 0.8)" } },
        "Twelve weeks. That is all it takes."
      )
    )
  );
}

/* ─────────────────────────────  COLLECTION  ───────────────────────────── */
const collection = [
  {
    tag: "DAWN",
    name: "Morning Clarity Residence",
    notes: "Travertine \u00B7 Linen \u00B7 Pale Oak \u00B7 Brass",
    price: "FROM \u00A3 89,000",
    image: slide1,
  },
  {
    tag: "DUSK",
    name: "Evening Unwind Penthouse",
    notes: "Walnut \u00B7 Velvet \u00B7 Smoked Glass \u00B7 Bronze",
    price: "FROM \u00A3 145,000",
    image: slide2,
    badge: "BESPOKE",
  },
  {
    tag: "NIGHT",
    name: "Deep Rest Sanctuary",
    notes: "Limestone \u00B7 Cashmere \u00B7 Patinated Steel",
    price: "FROM \u00A3 210,000",
    image: slide3,
  },
];

function Collection() {
  return React.createElement(
    "section",
    { className: "relative px-6 py-32 md:px-12", style: { background: "#000000" } },
    React.createElement("div", {
      "aria-hidden": true,
      className: "absolute inset-0 pointer-events-none",
      style: {
        background: "radial-gradient(circle at 30% 50%, rgba(255, 215, 0, 0.05), transparent 60%)",
      },
    }),
    React.createElement(
      "div",
      { className: "mx-auto max-w-7xl relative z-10" },
      React.createElement(
        "div",
        { className: "flex flex-col items-center gap-4 text-center" },
        React.createElement(
          "span",
          { className: "text-[10px] tracking-[0.5em]", style: { color: "rgba(255, 215, 0, 0.6)" } },
          "THE COLLECTION"
        ),
        React.createElement(
          "h2",
          { className: "font-display text-5xl md:text-6xl" },
          React.createElement(
            "span",
            { className: "text-white" },
            "Choose your "
          ),
          React.createElement(
            "span",
            { className: "italic", style: { color: "#FFD700", textShadow: "0 0 10px rgba(255, 215, 0, 0.3)" } },
            "ritual."
          )
        )
      ),
      React.createElement(
        "div",
        { className: "mt-20 grid gap-10 md:grid-cols-3 md:gap-8" },
        collection.map((c, i) =>
          React.createElement(
            motion.article,
            {
              key: c.tag,
              initial: { opacity: 0, y: 40 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, margin: "-80px" },
              transition: { duration: 1, delay: i * 0.15, ease: [0.76, 0, 0.24, 1] },
              className: "group relative flex flex-col",
            },
            React.createElement(
              "div",
              { className: "perspective-stage" },
              React.createElement(
                motion.div,
                {
                  className: "preserve-3d relative aspect-[4/5] w-full overflow-hidden rounded-sm",
                  style: { background: "#1a1a00", boxShadow: "0 0 0 1px rgba(255, 215, 0, 0.2)" },
                  whileHover: { rotateX: -4, rotateY: 4, scale: 1.02 },
                  transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
                },
                React.createElement("img", {
                  src: c.image,
                  alt: c.name,
                  className:
                    "absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110",
                }),
                React.createElement("div", {
                  "aria-hidden": true,
                  className: "pointer-events-none absolute inset-0",
                  style: { background: "linear-gradient(135deg, rgba(0,0,0,0.4), rgba(255,215,0,0.1))" },
                }),
                c.badge &&
                  React.createElement(
                    "span",
                    {
                      className:
                        "absolute right-4 top-4 rounded-full px-3 py-1 text-[9px] tracking-[0.4em] backdrop-blur",
                      style: { 
                        border: "1px solid rgba(255, 215, 0, 0.5)",
                        background: "rgba(0, 0, 0, 0.6)",
                        color: "#FFD700"
                      },
                    },
                    c.badge
                  ),
                React.createElement(
                  "div",
                  { className: "absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6" },
                  React.createElement(
                    "span",
                    { className: "text-[10px] tracking-[0.5em]", style: { color: "#FFD700" } },
                    c.tag
                  ),
                  React.createElement(
                    "h3",
                    { className: "font-display text-2xl md:text-3xl text-white" },
                    c.name
                  )
                )
              )
            ),
            React.createElement(
              "div",
              { className: "mt-6 flex items-end justify-between" },
              React.createElement(
                "div",
                { className: "flex flex-col gap-2" },
                React.createElement(
                  "p",
                  { className: "text-xs tracking-[0.2em]", style: { color: "rgba(255, 255, 255, 0.5)" } },
                  c.notes
                ),
                React.createElement(
                  "p",
                  { className: "font-display text-lg tracking-[0.2em]", style: { color: "#FFD700" } },
                  c.price
                )
              ),
              React.createElement(
                "button",
                {
                  className:
                    "group/btn flex items-center gap-2 text-[10px] tracking-[0.4em] transition-colors hover:text-yellow-400",
                  style: { color: "rgba(255, 255, 255, 0.7)" }
                },
                "ENQUIRE",
                React.createElement("span", {
                  className: "inline-block h-px w-6 transition-all duration-500 group-hover/btn:w-10",
                  style: { 
                    background: "rgba(255, 255, 255, 0.7)",
                    groupHover: { background: "#FFD700" }
                  },
                })
              )
            )
          )
        )
      )
    )
  );
}

/* ─────────────────────────────  CEREMONY / NEWSLETTER  ───────────────────────────── */
function Ceremony() {
  return React.createElement(
    "section",
    { className: "relative overflow-hidden px-6 py-32 md:px-12", style: { background: "#000000" } },
    React.createElement(motion.div, {
      "aria-hidden": true,
      className:
        "pointer-events-none absolute left-1/2 top-1/2 h-[80vh] w-[80vh] -translate-x-1/2 -translate-y-1/2 rounded-full",
      style: {
        background: "radial-gradient(circle, rgba(255, 215, 0, 0.08), transparent 65%)",
        filter: "blur(60px)",
      },
      animate: { scale: [1, 1.15, 1] },
      transition: { duration: 12, repeat: Infinity, ease: "easeInOut" },
    }),
    React.createElement(
      "div",
      { className: "relative mx-auto flex max-w-2xl flex-col items-center text-center" },
      React.createElement(
        "h2",
        { className: "font-display text-5xl md:text-7xl" },
        React.createElement(
          "span",
          { className: "text-white" },
          "Join the "
        ),
        React.createElement(
          "span",
          { className: "italic", style: { color: "#FFD700", textShadow: "0 0 15px rgba(255, 215, 0, 0.3)" } },
          "ceremony."
        )
      ),
      React.createElement(
        "p",
        { className: "mt-6 max-w-md text-sm tracking-[0.2em]", style: { color: "rgba(255, 255, 255, 0.6)" } },
        "Be the first to know. No noise. Only ritual."
      ),
      React.createElement(
        "form",
        {
          onSubmit: (e) => e.preventDefault(),
          className: "mt-12 flex w-full max-w-md items-center gap-4 pb-3",
          style: { borderBottom: "1px solid rgba(255, 215, 0, 0.4)" },
        },
        React.createElement("input", {
          type: "email",
          placeholder: "your@email.com",
          className:
            "flex-1 bg-transparent text-sm tracking-[0.2em] focus:outline-none",
          style: { color: "white", placeholderColor: "rgba(255, 255, 255, 0.3)" }
        }),
        React.createElement(
          "button",
          { className: "font-display text-sm tracking-[0.4em] transition-opacity hover:opacity-80", style: { color: "#FFD700" } },
          "BEGIN \u2192"
        )
      ),
      React.createElement(
        "div",
        { className: "mt-24 flex items-center gap-8 text-[10px] tracking-[0.5em]" },
        React.createElement("span", { style: { color: "rgba(255, 215, 0, 0.6)" } }, "LONDON"),
        React.createElement("span", { className: "h-px w-8", style: { background: "rgba(255, 215, 0, 0.4)" } }),
        React.createElement("span", { style: { color: "rgba(255, 215, 0, 0.6)" } }, "MILAN"),
        React.createElement("span", { className: "h-px w-8", style: { background: "rgba(255, 215, 0, 0.4)" } }),
        React.createElement("span", { style: { color: "rgba(255, 215, 0, 0.6)" } }, "KYOTO")
      )
    )
  );
}

/* ─────────────────────────────  ROOT  ───────────────────────────── */
export default function InteriorHero() {
  const [loaded, setLoaded] = useState(false);

  return React.createElement(
    "div",
    { className: "relative", style: { background: "#000000" } },
    React.createElement(AnimatePresence, null, !loaded && React.createElement(Preloader, { onDone: () => setLoaded(true) })),
    React.createElement(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: loaded ? 1 : 0 },
        transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] },
      },
      React.createElement(HeroStage, null),
      React.createElement(ChapterSection, null),
      React.createElement(Collection, null),
      React.createElement(Ceremony, null)
    )
  );
}