import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GALLERY } from "@/lib/constants";

const SLIDES = [GALLERY[1], GALLERY[6], GALLERY[15], GALLERY[18]];

export default function WorkshopShowcase() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y3 = useTransform(scrollYProgress, [0, 1], [120, -120]);

  return (
    <section
      ref={ref}
      data-testid="workshop-section"
      className="relative py-24 sm:py-32 bg-[#070707] border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-4">
                The Workshop
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.02] tracking-tight">
                A modern bay
                <br />
                <span className="text-zinc-500">for every job.</span>
              </h2>
              <p className="mt-6 text-zinc-400 font-light leading-relaxed">
                Dedicated service bays, OBD-II scanners, hydraulic lifts and a
                stocked spare-parts inventory — built for speed, calibrated for
                precision.
              </p>

              <dl className="mt-10 grid grid-cols-2 gap-px bg-white/5 border border-white/5">
                {[
                  ["9", "Service Bays"],
                  ["12", "Certified Technicians"],
                  ["100%", "Genuine Parts"],
                  ["24/7", "Roadside Support"],
                ].map(([v, l]) => (
                  <div key={l} className="bg-[#0a0a0a] p-5">
                    <dt className="font-display text-3xl font-bold text-white">
                      {v}
                    </dt>
                    <dd className="text-[11px] uppercase tracking-widest text-zinc-500 mt-1">
                      {l}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <motion.div style={{ y: y1 }} className="space-y-4 sm:space-y-6">
                <div className="overflow-hidden rounded-sm border border-white/5">
                  <img
                    src={SLIDES[0]}
                    alt="Workshop bay"
                    className="w-full aspect-[3/4] object-cover hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-sm border border-white/5">
                  <img
                    src={SLIDES[1]}
                    alt="Repair process"
                    className="w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
              </motion.div>
              <motion.div
                style={{ y: y2 }}
                className="space-y-4 sm:space-y-6 mt-10"
              >
                <div className="overflow-hidden rounded-sm border border-white/5">
                  <img
                    src={SLIDES[2]}
                    alt="Equipment"
                    className="w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <motion.div
                  style={{ y: y3 }}
                  className="overflow-hidden rounded-sm border border-white/5"
                >
                  <img
                    src={SLIDES[3]}
                    alt="Service bay"
                    className="w-full aspect-[3/4] object-cover hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
