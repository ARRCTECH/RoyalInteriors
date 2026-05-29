import { motion } from "framer-motion";
import vision1 from "../assets/vision-1.jpg";
import vision2 from "../assets/vision-2.jpg";

const ease = [0.76, 0, 0.24, 1];

const cards = [
  {
    n: "01",
    label: "Our Vision",
    title: "A leading name in commercial interior design.",
    body:
      "Setting new standards of excellence, fostering long-term relationships, and transforming workplaces into inspiring environments where businesses thrive.",
  },
  {
    n: "02",
    label: "Our Mission",
    title: "Innovative, functional & aesthetically composed.",
    body:
      "Designing commercial interiors that enhance productivity, reflect our clients' brand identity, and are built on a foundation of trust and integrity.",
  },
];

const locations = [
  "Pune",
  "Surat",
  "Raipur",
  "Hyderabad",
  "Mysuru",
  "Bangalore",
  "Udaipur",
  "Bhopal",
];

export default function VisionMission() {
  return (
    <section
      id="vision"
      className="relative w-full overflow-hidden bg-background px-5 py-16 md:px-14 md:py-20"
    >
      {/* Decorative top image strip - reduced height */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[40%]">
        <img
          src={vision1}
          alt=""
          aria-hidden
          loading="lazy"
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
        <div className="grain absolute inset-0 opacity-10 mix-blend-overlay" />
      </div>

      <div className="relative mx-auto max-w-[1500px]">
        {/* Header - reduced gap */}
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
              className="mb-4 flex items-center gap-4"
            >
              <span className="h-px w-10 bg-primary" />
              <span className="text-[9px] uppercase tracking-[0.4em] text-primary">
                Philosophy &amp; Reach
              </span>
            </motion.div>
            <h2 className="font-display text-[11vw] font-light leading-[0.92] tracking-tight md:text-[5vw] lg:text-[4vw]">
              <motion.span
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease }}
                className="block"
              >
                Vision &amp;
              </motion.span>
              <motion.span
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease, delay: 0.1 }}
                className="block italic text-gilt"
              >
                Mission
              </motion.span>
            </h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.3 }}
            className="max-w-md text-xs leading-relaxed text-muted-foreground md:col-span-5 md:text-sm"
          >
            Two principles guide every commission — a vision of what design can
            become, and a mission to make that vision tangible, room by room.
          </motion.p>
        </div>

        {/* Hex-style cards - reduced margin */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-2 md:gap-8">
          {cards.map((c, i) => (
            <motion.article
              key={c.n}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, ease, delay: i * 0.15 }}
              className="group relative overflow-hidden border border-border bg-card/40 p-5 backdrop-blur-sm transition-all duration-700 hover:border-primary/60 hover:bg-card/70 md:p-7"
              style={{
                clipPath:
                  i === 0
                    ? "polygon(0 0, 100% 0, 100% 88%, 92% 100%, 0 100%)"
                    : "polygon(0 0, 100% 0, 100% 100%, 8% 100%, 0 88%)",
              }}
            >
              {/* gilt hover sheen */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-primary/[0.08] to-transparent transition-transform duration-1000 ease-[var(--transition-silk)] group-hover:translate-x-full" />

              <div className="relative flex items-center justify-between">
                <span className="font-display text-4xl text-gilt md:text-5xl">
                  {c.n}
                </span>
                <span className="text-[9px] uppercase tracking-[0.35em] text-muted-foreground">
                  {c.label}
                </span>
              </div>
              <h3 className="relative mt-5 font-display text-xl leading-tight md:text-2xl">
                {c.title}
              </h3>
              <p className="relative mt-3 text-xs leading-relaxed text-muted-foreground md:text-sm">
                {c.body}
              </p>

              <div className="relative mt-5 flex items-center gap-3 text-[9px] uppercase tracking-[0.35em] text-primary">
                <span className="h-px w-6 bg-primary transition-all duration-500 group-hover:w-12" />
                Read more
              </div>
            </motion.article>
          ))}
        </div>

        {/* Locations + image - reduced margin */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-12 md:gap-10">
          {/* image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease }}
            className="relative md:col-span-5"
          >
            <div
              className="relative aspect-[4/5] overflow-hidden border border-border shadow-luxe"
              style={{ clipPath: "polygon(8% 0, 100% 0, 100% 92%, 92% 100%, 0 100%, 0 8%)" }}
            >
              <img
                src={vision2}
                alt="Studio material palette"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[2000ms] ease-[var(--transition-silk)] hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <div>
                  <div className="text-[8px]  text-white uppercase tracking-[0.35em] text-muted-foreground">
                    Annual Turnover
                  </div>
                  <div className="mt-1 font-display text-2xl text-white text-gilt md:text-3xl">
                    ₹40&nbsp;Cr<span className="text-foreground text-white">+</span>
                  </div>
                </div>
                
              </div>
            </div>
          </motion.div>

          {/* locations */}
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
              className="mb-4 flex items-center gap-4"
            >
              <span className="h-px w-8 bg-primary" />
              <span className="text-[9px] uppercase tracking-[0.4em] text-primary">
                Served Locations
              </span>
            </motion.div>

            <h3 className="font-display text-2xl leading-tight md:text-3xl">
              Crafting interiors across{" "}
              <span className="italic text-gilt">eight cities.</span>
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border sm:grid-cols-4">
              {locations.map((loc, i) => (
                <motion.div
                  key={loc}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, ease, delay: i * 0.06 }}
                  className="group relative flex aspect-[4/3] flex-col items-center justify-center bg-background p-3 transition-colors duration-500 hover:bg-card"
                >
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-[var(--gradient-gilt)] opacity-0 transition-all duration-700 ease-[var(--transition-silk)] group-hover:scale-y-100 group-hover:opacity-100" />
                  <span className="relative font-display text-[9px] uppercase tracking-[0.3em] text-muted-foreground transition-colors duration-500 group-hover:text-primary-foreground/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="relative mt-1 font-display text-base tracking-wide transition-colors duration-500 group-hover:text-primary-foreground md:text-lg">
                    {loc}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}