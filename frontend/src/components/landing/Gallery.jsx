import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Plus } from "lucide-react";
import { SHOWCASE } from "@/lib/constants";

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <section
      id="gallery"
      data-testid="gallery-section"
      className="relative py-24 sm:py-32 bg-[#0a0a0a] border-t border-white/5 overflow-hidden"
    >
      {/* faint grid + glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-[#007AFF]/8 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-4">
              Inside the Station
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.02] tracking-tight">
              Where the work
              <br />
              <span className="text-zinc-500">actually happens.</span>
            </h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-xs font-light">
            No stock imagery. Every frame below is our real workshop, our lifts,
            our team. Tap any photo to view it full-frame.
          </p>
        </motion.div>

        {/* Editorial bento grid — 12 col */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 auto-rows-[220px] sm:auto-rows-[260px]">
          {SHOWCASE.map((item, i) => (
            <motion.button
              key={item.src}
              type="button"
              onClick={() => setActive(item)}
              data-testid={`showcase-tile-${i}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.8,
                delay: (i % 3) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`gallery-tile group relative overflow-hidden rounded-sm border border-white/5 bg-[#0e0e0e] text-left ${item.span}`}
            >
              <img
                src={item.src}
                srcSet={item.srcSet}
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 58vw"
                alt={item.title}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                onError={(event) => {
                  if (event.currentTarget.src !== item.fallbackSrc) {
                    event.currentTarget.src = item.fallbackSrc;
                  }
                }}
                className="gallery-image absolute inset-0 w-full h-full object-cover opacity-85 grayscale-[15%] transition-all duration-[900ms] ease-out"
              />
              {/* spotlight vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_120%,rgba(0,122,255,0.25),transparent_60%)]" />

              {/* index */}
              <span className="absolute top-4 left-4 font-mono text-[11px] text-white/60 tracking-widest">
                {String(i + 1).padStart(2, "0")} / {String(SHOWCASE.length).padStart(2, "0")}
              </span>

              {/* expand icon */}
              <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <Plus className="w-4 h-4" />
              </span>

              {/* caption */}
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-1">
                  <span className="h-px w-6 bg-[#007AFF] transition-all duration-500 group-hover:w-10" />
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs text-zinc-300/80 font-light pl-8 max-w-sm">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/96 backdrop-blur-lg flex items-center justify-center p-4"
            onClick={() => setActive(null)}
            data-testid="showcase-lightbox"
          >
            <button
              onClick={() => setActive(null)}
              data-testid="showcase-lightbox-close"
              aria-label="Close"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.figure
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full"
            >
              <img
                src={active.src}
                srcSet={active.srcSet}
                sizes="(max-width: 639px) 94vw, 80vw"
                alt={active.title}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                onError={(event) => {
                  if (event.currentTarget.src !== active.fallbackSrc) {
                    event.currentTarget.src = active.fallbackSrc;
                  }
                }}
                className="w-full max-h-[78vh] object-contain rounded-sm shadow-[0_40px_140px_rgba(0,122,255,0.15)]"
              />
              <figcaption className="mt-4 flex items-center gap-3">
                <span className="h-px w-8 bg-[#007AFF]" />
                <span className="font-display text-lg font-bold text-white">
                  {active.title}
                </span>
                <span className="text-sm text-zinc-400">— {active.caption}</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
