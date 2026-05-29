import { motion } from "framer-motion";
import { useState } from "react";
import s1 from "../assets/service-1.jpg";
import s2 from "../assets/service-2.jpg";
import s3 from "../assets/service-3.jpg";
import s4 from "../assets/service-4.jpg";

const ease = [0.76, 0, 0.24, 1];

const services = [
  {
    k: "01",
    img: s1,
    title: "Space Planning",
    sub: "& Layout Design",
    body: "Floor plans engineered for flow, light and intimacy — every square metre considered.",
    tags: ["CAD Drafting", "Spatial Flow", "3D Walkthrough"],
  },
  {
    k: "02",
    img: s2,
    title: "Color & Material",
    sub: "Consultation",
    body: "Curated palettes and tactile materials sourced from ROYAL INTERIORS & DÉCORs across India and Europe.",
    tags: ["Mood Boards", "Sourcing", "Finishes"],
  },
  {
    k: "03",
    img: s3,
    title: "Custom Furniture",
    sub: "& Fixture Design",
    body: "Bespoke pieces handcrafted by our master makers — built to your space, signed by us.",
    tags: ["Joinery", "Brass Work", "Upholstery"],
  },
  {
    k: "04",
    img: s4,
    title: "Project Management",
    sub: "& Implementation",
    body: "Single point of contact, weekly walk-throughs and an immaculate handover — on time.",
    tags: ["Timeline", "On-site", "Handover"],
  },
];

export default function ServicesSection() {
  const [active, setActive] = useState(null);

  return (
    <section
      id="services"
      className="relative w-full overflow-hidden bg-background px-5 py-12 md:px-14 md:py-16"
    >
      {/* Ambient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-float-orb absolute -right-40 top-1/3 h-[34rem] w-[34rem] rounded-full bg-primary/[0.05] blur-[160px]" />
        <div
          className="animate-float-orb absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-accent/[0.06] blur-[140px]"
          style={{ animationDelay: "-9s" }}
        />
      </div>

      <div className="relative mx-auto max-w-[1500px]">
        {/* Header - reduced gap */}
        <div className="grid grid-cols-1 items-end gap-5 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease }}
              className="mb-4 flex items-center gap-4"
            />
            <h2 className="font-display text-[12vw] font-light leading-[0.9] tracking-tight md:text-[6vw] lg:text-[4.5vw]">
              {"Our".split("").map((c, i) => (
                <motion.span
                  key={i}
                  initial={{ y: 80, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease, delay: i * 0.05 }}
                  className="inline-block"
                >
                  {c}
                </motion.span>
              ))}{" "}
              <motion.span
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease, delay: 0.35 }}
                className="italic text-gilt"
              >
                Services
              </motion.span>
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.4 }}
            className="max-w-md text-xs leading-relaxed text-muted-foreground md:text-sm lg:col-span-5 lg:text-right"
          >
            Four disciplines, one studio. From the first sketch to the final
            install — we shape every surface, joint and shadow with intent.
          </motion.p>
        </div>

        {/* Grid - reduced margin */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {services.map((s, i) => {
            const isActive = active === i;
            return (
              <motion.article
                key={s.k}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1, ease, delay: i * 0.12 }}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className="group relative flex flex-col overflow-hidden border border-border bg-card/40 backdrop-blur-sm transition-colors duration-700 hover:border-primary/60"
              >
                {/* Image - reduced aspect ratio */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <motion.img
                    src={s.img}
                    alt={`${s.title} ${s.sub}`}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="absolute inset-0 h-full w-full object-cover"
                    animate={{ scale: isActive ? 1.08 : 1 }}
                    transition={{ duration: 1.2, ease }}
                  />
                  {/* dark wash */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  {/* gilt sheen sweep */}
                  <motion.div
                    initial={{ x: "-120%" }}
                    animate={{ x: isActive ? "120%" : "-120%" }}
                    transition={{ duration: 1.4, ease }}
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-primary/15 to-transparent"
                  />
                  {/* number badge - smaller */}
                  <span className="absolute left-3 top-3 font-display text-lg text-primary md:text-xl">
                    {s.k}
                  </span>
                  {/* corner ticks - smaller */}
                  <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-primary/70" />
                  <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-primary/70" />
                </div>

                {/* Copy - reduced padding */}
                <div className="relative flex flex-1 flex-col p-4 md:p-5">
                  <h3 className="font-display text-xl leading-tight md:text-2xl">
                    {s.title}
                    <span className="block italic text-gilt">{s.sub}</span>
                  </h3>

                  {/* expanding line - reduced margin */}
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease, delay: 0.3 + i * 0.1 }}
                    className="mt-3 block h-px origin-left bg-primary/50"
                  />

                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground md:text-[13px]">
                    {s.body}
                  </p>

                  {/* Tags - smaller */}
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="border border-border/70 px-2 py-0.5 text-[8px] uppercase tracking-[0.2em] text-muted-foreground transition-colors group-hover:border-primary/40 group-hover:text-foreground md:text-[9px]"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}