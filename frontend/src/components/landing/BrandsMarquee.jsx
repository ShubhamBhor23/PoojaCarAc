import { motion } from "framer-motion";
import { BRANDS } from "@/lib/constants";

/**
 * BrandsMarquee — Premium auto-scrolling logo wall showing every car brand
 * Pooja Car A/C services. Pure CSS marquee for buttery-smooth performance.
 */
export default function BrandsMarquee() {
  // Duplicate the list to create a seamless loop
  const loop = [...BRANDS, ...BRANDS];

  return (
    <section
      id="brands"
      data-testid="brands-section"
      className="relative py-20 sm:py-24 bg-[#070707] border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-3">
              Every Brand. Every Model.
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.05]">
              We service all major car brands
            </h2>
          </div>
          <div className="text-xs text-zinc-500 max-w-xs">
            From Indian favourites to premium European marques — certified
            expertise for {BRANDS.length}+ brands.
          </div>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative">
        {/* Edge fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 z-10 bg-gradient-to-r from-[#070707] to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 z-10 bg-gradient-to-l from-[#070707] to-transparent pointer-events-none" />

        <div className="flex gap-3 sm:gap-5 marquee-track">
          {loop.map((b, i) => (
            <div
              key={`${b.name}-${i}`}
              data-testid={`brand-logo-${b.name.toLowerCase().replace(/\s+/g, "-")}`}
              className="shrink-0 w-[140px] sm:w-[170px] h-[100px] sm:h-[120px] rounded-sm bg-white/[0.025] border border-white/5 hover:border-[#007AFF]/40 hover:bg-white/[0.04] transition-all flex items-center justify-center p-5 group"
              title={b.name}
            >
              <img
                src={`/assets/brands/${b.file}`}
                alt={b.name}
                loading="lazy"
                className="max-w-full max-h-full object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .marquee-track {
          width: max-content;
          animation: marquee-scroll 50s linear infinite;
        }
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track:hover { animation-play-state: paused; }
      `}</style>
    </section>
  );
}
