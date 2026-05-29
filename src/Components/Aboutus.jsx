import { motion } from "framer-motion";
import about1 from "../assets/about-1.jpg";
import about2 from "../assets/about-2.jpg";

const ease = [0.76, 0, 0.24, 1];

const pillars = [
  {
    k: "01",
    title: "Integrity",
    body:
      "We deliver on what we promise. When we can't, we tell you and recommit — transparency is the foundation of every project.",
  },
  {
    k: "02",
    title: "Collaboration",
    body:
      "It's in everything we do. We work side by side with clients, trades and suppliers — every voice counts in the room.",
  },
  {
    k: "03",
    title: "Community",
    body:
      "We empower clients through considered design — helping them realise spaces with purpose, warmth and intention.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-background px-5 py-16 md:px-14 md:py-20"
    >
      {/* Ambient blurs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-float-orb absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-primary/[0.06] blur-[140px]" />
        <div
          className="animate-float-orb absolute -right-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-accent/[0.06] blur-[160px]"
          style={{ animationDelay: "-7s" }}
        />
      </div>

      <div className="relative mx-auto grid max-w-[1500px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        {/* LEFT — copy */}
        <div className="lg:col-span-7">
          {/* eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease }}
            className="mb-5 flex items-center gap-4"
          >
            <span className="h-px w-12 bg-primary" />
          </motion.div>

          {/* heading - reduced size */}
          <h2 className="font-display text-[12vw] font-light leading-[0.9] tracking-tight md:text-[5.5vw] lg:text-[4.5vw]">
            {"About".split("").map((c, i) => (
              <motion.span
                key={i}
                initial={{ y: 60, opacity: 0 }}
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
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease, delay: 0.4 }}
              className="italic text-gilt"
            >
              the&nbsp;Studio
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.5 }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base"
          >
            Since 2002, ROYAL INTERIORS & DÉCOR has been a quiet authority in interior and
            exterior design. We craft spaces that reflect the people who inhabit
            them — composed, considered, and built to last across generations.
          </motion.p>

          {/* Pillars accordion-style - reduced padding */}
          <div className="mt-8 space-y-px border-t border-border">
            {pillars.map((p, i) => (
              <motion.div
                key={p.k}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, ease, delay: 0.15 * i }}
                className="group relative grid grid-cols-[auto_1fr] items-start gap-4 border-b border-border py-5 md:grid-cols-[60px_160px_1fr] md:gap-8 md:py-6"
              >
                {/* gilt hover wash */}
                <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-primary/[0.07] to-transparent transition-transform duration-700 ease-[var(--transition-silk)] group-hover:scale-x-100" />

                <span className="relative font-display text-xl text-gilt md:text-2xl">
                  {p.k}
                </span>
                <h3 className="relative font-display text-xl md:text-2xl">
                  {p.title}
                </h3>
                <p className="relative col-span-2 max-w-lg text-xs leading-relaxed text-muted-foreground md:col-span-1 md:text-sm">
                  {p.body}
                </p>

                <span className="absolute right-0 top-1/2 hidden -translate-y-1/2 text-primary opacity-0 transition-all duration-500 group-hover:translate-x-2 group-hover:opacity-100 md:block">
                  →
                </span>
              </motion.div>
            ))}
          </div>

          {/* signature line - reduced margin */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease, delay: 0.4 }}
            className="mt-6 font-display text-lg italic text-primary md:text-xl"
          >
            “We create your dreams — inspire &amp; design.”
          </motion.p>
        </div>

        {/* RIGHT — collage of images */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none">
            {/* tall hero image */}
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.2, ease }}
              className="absolute inset-0 overflow-hidden border border-border shadow-luxe"
              style={{ clipPath: "polygon(0 0, 100% 0, 100% 92%, 88% 100%, 0 100%)" }}
            >
              <img
                src={about1}
                alt="ROYAL INTERIORS & DÉCOR studio session"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1800ms] ease-[var(--transition-silk)] hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/60" />
            </motion.div>

            {/* small overlay image - slightly smaller */}
            <motion.div
              initial={{ opacity: 0, x: -40, y: 40 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease, delay: 0.3 }}
              className="absolute -bottom-6 -left-4 z-10 hidden h-36 w-36 overflow-hidden border border-primary/40 shadow-gilt md:block lg:-left-10 lg:h-44 lg:w-44"
            >
              <img
                src={about2}
                alt="Designer hand sketching"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1800ms] hover:scale-110"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-primary/30" />
            </motion.div>

            {/* gilt frame ticks - slightly smaller */}
            <span className="absolute -right-2 -top-2 h-8 w-8 border-r border-t border-primary" />
            <span className="absolute -bottom-2 -left-2 h-8 w-8 border-b border-l border-primary" />

            {/* stat badge - slightly smaller */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: 0.6 }}
              className="absolute -right-2 top-6 z-20 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-primary/60 bg-background/80 backdrop-blur md:right-3 md:h-28 md:w-28"
            >
              <span className="font-display text-white text-2xl text-gilt md:text-3xl">22</span>
              <span className="mt-1 text-[8px] uppercase tracking-[0.3em] text-muted-foreground text-white">
                Years
              </span>
            </motion.div>
          </div>

          {/* vertical caption - hidden on smaller screens */}
          
        </div>
      </div>
    </section>
  );
}