import { motion } from "framer-motion";
import { Check, Lightbulb, Zap, Wind, Video, Briefcase } from "lucide-react";
import expertise1 from "../assets/expertise-1.jpg";
import expertise2 from "../assets/expertise-2.jpg";

const ease = [0.76, 0, 0.24, 1];

const items = [
  {
    icon: Lightbulb,
    title: "Smart IT Solution",
    desc: "Optimize energy use and create the perfect ambiance with smart, sensor-based lighting solutions.",
  },
  {
    icon: Zap,
    title: "Automated Lights Control",
    desc: "Seamlessly integrates with any air conditioning system for efficient climate control.",
  },
  {
    icon: Wind,
    title: "All Type of AC Compatible",
    desc: "Effortlessly compatible with all air conditioning systems, ensuring optimal comfort and seamless integration.",
  },
  {
    icon: Video,
    title: "Smart Conference Room",
    desc: "Revolutionize meetings with advanced technology and automated features for seamless collaboration.",
  },
  {
    icon: Briefcase,
    title: "Turnkey Projects",
    desc: "End-to-end interior solutions, delivering your vision with precision and professionalism.",
  },
];

export default function ExpertiseSection() {
  return (
    <section className="relative overflow-hidden bg-background py-16 md:py-20">
      {/* Ambient orbs - reduced size */}
      <div className="pointer-events-none absolute -left-32 top-32 h-[300px] w-[300px] rounded-full bg-primary/10 blur-[120px] animate-float-orb" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[350px] w-[350px] rounded-full bg-accent/10 blur-[140px] animate-float-orb" style={{ animationDelay: "3s" }} />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Eyebrow - reduced margin */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mb-4 flex items-center gap-4"
        >
          <div className="h-px w-10 bg-primary" />
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary">04 — Our Craft</span>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Title + list */}
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease }}
              className="font-display text-4xl leading-[1.05] tracking-tight text-foreground md:text-5xl lg:text-6xl"
            >
              Our <span className="italic text-gilt">Expertise</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease, delay: 0.15 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base"
            >
              Where intuition meets engineering. Five quiet disciplines that
              shape every space we touch — from intelligent lighting to fully
              orchestrated turnkey environments.
            </motion.p>

            {/* List - reduced margin and padding */}
            <ul className="mt-8 space-y-1">
              {items.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.li
                    key={item.title}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease, delay: i * 0.08 }}
                    className="group relative flex gap-4 rounded-lg border border-transparent p-4 transition-all duration-500 hover:border-primary/30 hover:bg-card/40"
                  >
                    {/* Gilt index line */}
                    <span className="absolute left-0 top-1/2 h-0 w-[2px] -translate-y-1/2 bg-primary transition-all duration-500 group-hover:h-2/3" />

                    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-card transition-all duration-500 group-hover:border-primary group-hover:shadow-gilt">
                      <Icon className="h-4 w-4 text-primary" strokeWidth={1.5} />
                      <Check className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full bg-primary p-0.5 text-primary-foreground opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-display text-lg font-semibold text-foreground transition-colors duration-500 group-hover:text-primary md:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground md:text-sm">
                        {item.desc}
                      </p>
                    </div>

                    <span className="hidden font-display text-xs text-muted-foreground/40 md:block">
                      0{i + 1}
                    </span>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          {/* Right: Image collage - reduced height */}
          <div className="relative lg:col-span-5">
            <div className="sticky top-24">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease }}
                className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-luxe"
              >
                <img
                  src={expertise1}
                  alt="Luxe interior craft"
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

                {/* Floating tag - reduced size */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-primary">In-Studio</p>
                    <p className="mt-1 font-display text-xl text-foreground md:text-2xl">Material Curation</p>
                  </div>
                  <span className="font-display text-3xl text-gilt md:text-4xl">240+</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9, x: -40 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease, delay: 0.25 }}
                className="absolute -bottom-8 -left-4 hidden aspect-[4/3] w-40 overflow-hidden rounded-sm border-4 border-background shadow-luxe md:block md:w-44 lg:w-52"
              >
                <img
                  src={expertise2}
                  alt="Material samples"
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover"
                />
              </motion.div>

              {/* Vertical caption */}
              <div className="absolute -right-2 top-0 hidden lg:block">
                <span className="block origin-top-right rotate-90 whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.4em] text-muted-foreground">
                  ROYAL INTERIORS & DÉCOR — Crafted in Pune
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}