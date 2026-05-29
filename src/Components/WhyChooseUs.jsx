import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import why1 from "../assets/why-1.jpg";
import why2 from "../assets/why-2.jpg";

const ease = [0.76, 0, 0.24, 1];

const reasons = [
  {
    k: "01",
    title: "Integrity at our Core",
    body: "We deliver on our promises with full transparency. No surprises, just considered, accountable work from sketch to handover.",
  },
  {
    k: "02",
    title: "Innovative Designs",
    body: "We blend creativity with function — crafting interiors that inspire daily and quietly evolve with the people who live in them.",
  },
  {
    k: "03",
    title: "Quality Craftsmanship",
    body: "Premium materials, master makers, obsessive detailing. Every joint, edge and finish is held to a single uncompromising standard.",
  },
  {
    k: "04",
    title: "Timely Delivery",
    body: "Your time is the rarest material. We protect it — milestones honoured, projects delivered on the date we promised.",
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section
      id="why"
      ref={ref}
      className="relative w-full overflow-hidden bg-background px-5 py-16 md:px-14 md:py-20"
    >
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-float-orb absolute left-1/3 top-10 h-[26rem] w-[26rem] rounded-full bg-accent/[0.05] blur-[140px]" />
        <div
          className="animate-float-orb absolute -right-40 bottom-1/4 h-[32rem] w-[32rem] rounded-full bg-primary/[0.06] blur-[160px]"
          style={{ animationDelay: "-6s" }}
        />
      </div>

      <div className="relative mx-auto grid max-w-[1500px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        {/* LEFT — copy & reasons */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease }}
            className="mb-5 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-primary" />
            <span className="text-[9px] uppercase tracking-[0.4em] text-primary">
              The ROYAL INTERIORS & DÉCOR Difference
            </span>
          </motion.div>

          <h2 className="font-display text-[11vw] font-light leading-[0.9] tracking-tight md:text-[5.5vw] lg:text-[4.5vw]">
            {"Why".split("").map((c, i) => (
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
            ))}
            <br />
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease, delay: 0.35 }}
              className="italic text-gilt"
            >
              choose&nbsp;us?
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.45 }}
            className="mt-5 max-w-xl text-xs leading-relaxed text-muted-foreground md:text-sm"
          >
            Four reasons our clients return — and refer. Each project is a
            quiet, long-term partnership built on craft, candor and care.
          </motion.p>

          {/* Reasons - reduced margin */}
          <div className="mt-8 grid grid-cols-1 gap-px bg-border/70 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <motion.div
                key={r.k}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, ease, delay: i * 0.12 }}
                className="group relative overflow-hidden bg-background p-5 transition-colors duration-700 hover:bg-card/60 md:p-6"
              >
                {/* gilt corner reveal */}
                <span className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rotate-45 bg-primary/0 transition-colors duration-700 group-hover:bg-primary/10" />

                {/* check mark - smaller */}
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/60 text-primary transition-all duration-700 group-hover:border-primary group-hover:bg-primary/10">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="h-4 w-4"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-xs text-gilt">{r.k}</span>
                  <h3 className="font-display text-xl leading-tight md:text-2xl">
                    {r.title}
                  </h3>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-muted-foreground md:text-[13px]">
                  {r.body}
                </p>

                {/* expanding underline - smaller */}
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease, delay: 0.4 + i * 0.1 }}
                  className="mt-4 block h-px w-12 origin-left bg-primary/60"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* RIGHT — image collage - reduced height */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto h-[480px] w-full max-w-md lg:max-w-none">
            {/* big image */}
            <motion.div
              style={{ y: y1 }}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.2, ease }}
              className="absolute right-0 top-0 h-[68%] w-[82%] overflow-hidden border border-border shadow-luxe"
            >
              <img
                src={why1}
                alt="ROYAL INTERIORS & DÉCOR interior craft"
                loading="lazy"
                width={1024}
                height={1024}
                className="h-full w-full object-cover transition-transform duration-[1800ms] ease-[var(--transition-silk)] hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </motion.div>

            {/* small overlay image */}
            <motion.div
              style={{ y: y2 }}
              initial={{ opacity: 0, x: -40, y: 40 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease, delay: 0.3 }}
              className="absolute -bottom-2 left-0 z-10 h-[44%] w-[58%] overflow-hidden border border-primary/40 shadow-gilt"
            >
              <img
                src={why2}
                alt="Hand-finishing detail"
                loading="lazy"
                width={1024}
                height={1024}
                className="h-full w-full object-cover transition-transform duration-[1800ms] hover:scale-110"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-primary/30" />
            </motion.div>

            {/* gilt ticks - smaller */}
            <span className="absolute right-0 top-0 h-8 w-8 -translate-x-2 -translate-y-2 border-r border-t border-primary" />
            <span className="absolute bottom-0 left-0 h-8 w-8 translate-x-2 translate-y-2 border-b border-l border-primary" />

            {/* floating stat - smaller */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: 0.6 }}
              className="absolute right-2 top-1/2 z-20 flex h-24 w-24 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-primary/60 bg-background/85 backdrop-blur md:right-4 md:h-28 md:w-28"
            >
              <span className="font-display text-2xl text-gilt md:text-3xl text-white">
                240+
              </span>
              <span className="mt-1 text-[7px] uppercase tracking-[0.3em] text-muted-foreground md:text-[8px] text-white">
                Spaces Delivered
              </span>
              <span className="absolute inset-0 rounded-full border border-primary/30 animate-pulse-ring" />
            </motion.div>

            {/* vertical caption - hidden on smaller screens */}
            <span className="absolute -right-8 bottom-10 hidden rotate-180 text-[9px] uppercase tracking-[0.4em] text-muted-foreground [writing-mode:vertical-rl] lg:block">
              ROYAL INTERIORS & DÉCOR · Process · 2002 — Today
            </span>
          </div>

          {/* signature line - reduced margin */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease, delay: 0.4 }}
            className="mt-8 font-display text-lg italic text-primary md:text-xl"
          >
            “We don't decorate rooms. We compose homes.”
          </motion.p>
        </div>
      </div>
    </section>
  );
}