import { motion } from "framer-motion";

const STATS = [
  ["9", "Service Bays"],
  ["12", "Certified Technicians"],
  ["100%", "Genuine Parts"],
  ["24/7", "Roadside Support"],
];

export default function WorkshopShowcase() {
  return (
    <section
      data-testid="workshop-section"
      className="relative py-24 sm:py-32 bg-[#070707] border-t border-white/5 overflow-hidden"
    >
      {/* ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full bg-[#007AFF]/8 blur-[150px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-5">
            The Workshop
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.02] tracking-tight">
            A modern bay for every job.
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-zinc-400 font-light leading-relaxed text-base sm:text-lg">
            Dedicated service bays, OBD-II scanners, hydraulic lifts and a
            stocked spare-parts inventory — built for speed, calibrated for
            precision.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {STATS.map(([v, l], i) => (
            <motion.div
              key={l}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-testid={`workshop-stat-${i}`}
              className="bg-[#0a0a0a] p-7 sm:p-9"
            >
              <dt className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-none">
                {v}
              </dt>
              <dd className="mt-2.5 text-[11px] uppercase tracking-[0.18em] text-zinc-500 leading-snug">
                {l}
              </dd>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
