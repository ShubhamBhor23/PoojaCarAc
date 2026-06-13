import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, GitCompare } from "lucide-react";
import { GALLERY } from "@/lib/constants";

// Pick a diverse subset for the masonry grid; full list available for lightbox
const MASONRY = [
  { src: GALLERY[0], h: "row-span-2" },
  { src: GALLERY[2], h: "" },
  { src: GALLERY[5], h: "" },
  { src: GALLERY[6], h: "row-span-2" },
  { src: GALLERY[8], h: "" },
  { src: GALLERY[10], h: "" },
  { src: GALLERY[12], h: "row-span-2" },
  { src: GALLERY[14], h: "" },
  { src: GALLERY[16], h: "" },
  { src: GALLERY[17], h: "" },
];

// Before / After pairs (using two related shots from the workshop set)
const BEFORE_AFTER = [
  { before: GALLERY[3], after: GALLERY[4], label: "A/C Restoration" },
  { before: GALLERY[7], after: GALLERY[9], label: "Engine Service" },
  { before: GALLERY[11], after: GALLERY[13], label: "Panel & Paint" },
];

function BeforeAfterSlider({ before, after, label }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative w-full aspect-[16/10] overflow-hidden rounded-sm border border-white/10 select-none">
      <img
        src={after}
        alt={`After — ${label}`}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${pos}%` }}
      >
        <img
          src={before}
          alt={`Before — ${label}`}
          draggable={false}
          className="absolute inset-0 h-full object-cover"
          style={{ width: `${pos > 0 ? (100 / pos) * 100 : 0}%` }}
        />
      </div>

      {/* Labels */}
      <div className="absolute top-3 left-3 px-2.5 py-1 text-[10px] uppercase tracking-widest bg-black/60 backdrop-blur-md text-white rounded-sm">
        Before
      </div>
      <div className="absolute top-3 right-3 px-2.5 py-1 text-[10px] uppercase tracking-widest bg-[#007AFF] text-white rounded-sm">
        After
      </div>

      {/* Handle */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white pointer-events-none"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-[0_0_20px_rgba(0,122,255,0.6)]">
          <GitCompare className="w-4 h-4 text-black" />
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        data-testid={`ba-slider-${label}`}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        aria-label={`Before after slider for ${label}`}
      />

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-black/70 backdrop-blur-md text-white text-xs rounded-sm">
        {label}
      </div>
    </div>
  );
}

export default function Gallery() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const next = () => setLightboxIdx((i) => (i + 1) % GALLERY.length);
  const prev = () => setLightboxIdx((i) => (i - 1 + GALLERY.length) % GALLERY.length);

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
          className="max-w-2xl mb-14"
        >
          <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-4">
            Before · After
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.05] tracking-tight">
            Real work. Real cars.
            <br />
            <span className="text-zinc-500">Real results.</span>
          </h2>
        </motion.div>

        {/* Before/After sliders */}
        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {BEFORE_AFTER.map((ba) => (
            <motion.div
              key={ba.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              data-testid={`before-after-${ba.label}`}
            >
              <BeforeAfterSlider {...ba} />
            </motion.div>
          ))}
        </div>

        {/* Masonry */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] sm:auto-rows-[220px] gap-3">
          {MASONRY.map((m, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              onClick={() => setLightboxIdx(GALLERY.indexOf(m.src))}
              data-testid={`gallery-tile-${i}`}
              className={`group relative overflow-hidden rounded-sm border border-white/5 ${m.h}`}
            >
              <img
                src={m.src}
                alt={`Workshop photo ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-3 left-3 right-3 text-left text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="px-2 py-1 bg-black/60 rounded-sm">
                  View larger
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
