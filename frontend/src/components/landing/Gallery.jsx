import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import { GALLERY } from "@/lib/constants";

// Bento-style masonry layout using all 19 workshop photos for a rich photo dump
const TILE_SPANS = [
  "row-span-2",
  "",
  "",
  "row-span-2",
  "",
  "",
  "row-span-2",
  "",
  "",
  "",
  "row-span-2",
  "",
  "",
  "row-span-2",
  "",
  "",
  "row-span-2",
  "",
  "",
];

export default function Gallery() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const next = () => setLightboxIdx((i) => (i + 1) % GALLERY.length);
  const prev = () =>
    setLightboxIdx((i) => (i - 1 + GALLERY.length) % GALLERY.length);

  return (
    <section
      id="gallery"
      data-testid="gallery-section"
      className="relative py-24 sm:py-32 bg-[#0a0a0a] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-4">
              The Garage · Photo Dump
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.02] tracking-tight">
              Inside the workshop.
              <br />
              <span className="text-zinc-500">Real work, real cars.</span>
            </h2>
            <p className="mt-5 text-zinc-400 font-light max-w-xl">
              A walk-through of our bays, equipment, ongoing jobs and genuine
              parts. Tap any photo to view fullscreen.
            </p>
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-sm">
            <Camera className="w-4 h-4" strokeWidth={1.6} />
            <span>{GALLERY.length} photos</span>
          </div>
        </motion.div>

        {/* Masonry — uses all 19 workshop photos */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[160px] sm:auto-rows-[220px] gap-3">
          {GALLERY.map((src, i) => (
            <motion.button
              key={src}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: (i % 8) * 0.04 }}
              onClick={() => setLightboxIdx(i)}
              data-testid={`gallery-tile-${i}`}
              className={`group relative overflow-hidden rounded-sm border border-white/5 ${TILE_SPANS[i] || ""}`}
            >
              <img
                src={src}
                alt={`Workshop photo ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-3 left-3 right-3 text-left text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="px-2 py-1 bg-black/60 rounded-sm">
                  View larger · {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightboxIdx(null)}
            data-testid="gallery-lightbox"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx(null);
              }}
              data-testid="lightbox-close"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              data-testid="lightbox-prev"
              className="absolute left-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <motion.img
              key={lightboxIdx}
              src={GALLERY[lightboxIdx]}
              alt="Workshop"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[92vw] object-contain rounded-sm shadow-[0_30px_120px_rgba(0,122,255,0.2)]"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              data-testid="lightbox-next"
              className="absolute right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs text-zinc-400">
              {lightboxIdx + 1} / {GALLERY.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
