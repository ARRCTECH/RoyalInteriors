import { motion } from "framer-motion";

const ease = [0.76, 0, 0.24, 1];

const clients = [
  "FEV", "SANDVIK", "KANTHAL", "Herbayu", "China Express",
  "Leicester Denim", "CredR", "Vodlo", "Grupo Antolin", "Kapil's",
  "Paa Roti", "Alard", "Atlas Copco", "Crazy Bites", "Bigbox",
];

export default function ClientsSection() {
  return (
    <section className="relative overflow-hidden bg-card py-24 md:py-32">
      {/* Ambient gradients */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-60" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-20 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="mb-6 flex items-center gap-4"
          >
            <div className="h-px w-12 bg-primary" />
            <span className="text-xs uppercase tracking-[0.4em] text-primary">05 — Trusted by</span>
            <div className="h-px w-12 bg-primary" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease }}
            className="font-display text-5xl leading-[1.05] tracking-tight text-foreground md:text-6xl lg:text-7xl"
          >
            Our <span className="italic text-gilt">Clients</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
            className="mt-6 max-w-xl font-display text-xl italic text-muted-foreground"
          >
            A quiet roster of brands and households who trusted us with their spaces.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border/60 bg-border/60 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {clients.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease, delay: i * 0.04 }}
              className="group relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-card transition-colors duration-500 hover:bg-background"
            >
              {/* Gilt corner sheen on hover */}
              <span className="absolute left-0 top-0 h-6 w-6 -translate-x-full -translate-y-full bg-primary/40 blur-xl transition-transform duration-700 group-hover:translate-x-0 group-hover:translate-y-0" />
              <span className="absolute bottom-0 right-0 h-6 w-6 translate-x-full translate-y-full bg-accent/40 blur-xl transition-transform duration-700 group-hover:translate-x-0 group-hover:translate-y-0" />

              {/* Corner ticks */}
              <span className="absolute left-3 top-3 h-2 w-2 border-l border-t border-primary/0 transition-colors duration-500 group-hover:border-primary" />
              <span className="absolute bottom-3 right-3 h-2 w-2 border-b border-r border-primary/0 transition-colors duration-500 group-hover:border-primary" />

              <div className="relative px-4 text-center">
                <span className="font-display text-xl text-muted-foreground transition-all duration-500 group-hover:text-gilt md:text-2xl">
                  {name}
                </span>
                <div className="mx-auto mt-2 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease, delay: 0.4 }}
          className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 text-xs uppercase tracking-[0.3em] text-muted-foreground sm:flex-row"
        >
          <span>15+ Marquee Collaborations</span>
          <span className="text-primary">— Since 2003</span>
          <span>India · Middle East</span>
        </motion.div>
      </div>
    </section>
  );
}