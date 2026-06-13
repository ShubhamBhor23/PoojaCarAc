import { motion } from "framer-motion";
import {
  Snowflake,
  GitCompare,
  Cog,
  Disc3,
  Zap,
  ScanLine,
  Wrench,
  ShieldCheck,
  Car,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { SERVICES, WHATSAPP_LINK } from "@/lib/constants";

const ICONS = { Snowflake, GitCompare, Cog, Disc3, Zap, ScanLine, Wrench, ShieldCheck, Car, Sparkles };

export default function Services() {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="relative py-24 sm:py-32 bg-[#0a0a0a] overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-[#007AFF]/10 blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-4">
            Our Services
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.02] tracking-tight">
            Everything your car needs.
            <br />
            <span className="text-zinc-500">Under one roof.</span>
          </h2>
          <p className="mt-6 text-zinc-400 text-base sm:text-lg font-light max-w-xl">
            Nine specialised verticals. One trusted workshop. From quick A/C
            top-ups to full accidental restoration — our certified team handles
            it all.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <motion.a
                key={s.id}
                href={WHATSAPP_LINK(`Hi! I'm interested in: ${s.title}`)}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`service-card-${s.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -3 }}
                className="group relative bg-[#0a0a0a] hover:bg-[#0e0e0e] p-7 sm:p-9 transition-colors duration-300 overflow-hidden cursor-pointer"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#007AFF]/10 via-transparent to-transparent pointer-events-none" />

                <div className="relative flex items-start justify-between mb-8">
                  <div className="w-14 h-14 rounded-md bg-white/[0.03] border border-white/10 flex items-center justify-center group-hover:border-[#007AFF]/50 group-hover:bg-[#007AFF]/10 transition-colors duration-300">
                    {Icon && (
                      <Icon
                        className="w-6 h-6 text-white group-hover:text-[#007AFF] transition-colors"
                        strokeWidth={1.4}
                      />
                    )}
                  </div>
                  <span className="text-xs text-zinc-600 font-mono">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-[22px] font-bold text-white mb-3 leading-tight">
                  {s.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed font-light">
                  {s.desc}
                </p>

                <div className="mt-7 flex items-center gap-2 text-xs font-medium text-zinc-500 group-hover:text-[#007AFF] transition-colors">
                  Learn More
                  <ArrowUpRight
                    className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    strokeWidth={2}
                  />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
