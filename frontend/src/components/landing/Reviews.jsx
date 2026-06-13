import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { REVIEWS, BUSINESS } from "@/lib/constants";

export default function Reviews() {
  const [idx, setIdx] = useState(0);
  const len = REVIEWS.length;

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % len), 6000);
    return () => clearInterval(t);
  }, [len]);

  const r = REVIEWS[idx];

  return (
    <section
      id="reviews"
      data-testid="reviews-section"
      className="relative py-24 sm:py-32 bg-[#0a0a0a] border-t border-white/5 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#007AFF]/8 blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left: Overall rating card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            data-testid="overall-rating-card"
            className="lg:col-span-4 glass p-8 rounded-sm relative overflow-hidden"
          >
            <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-4">
              Customer Verdict
            </div>
            <div className="font-display text-7xl font-extrabold text-white tracking-tighter">
              {BUSINESS.rating}
              <span className="text-3xl text-zinc-500">/5</span>
            </div>
            <div className="flex items-center gap-1 mt-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(BUSINESS.rating)
                      ? "text-[#FFB800] fill-[#FFB800]"
                      : i < BUSINESS.rating
                      ? "text-[#FFB800]/60 fill-[#FFB800]/60"
                      : "text-zinc-700"
                  }`}
                />
              ))}
            </div>
            <p className="mt-5 text-zinc-400 text-sm font-light leading-relaxed">
              Rated by {BUSINESS.reviewsCount}+ happy customers on Google
              Business — and counting.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-zinc-500">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34C759] animate-pulse" />
              Live verified reviews
            </div>
          </motion.div>

          {/* Right: Carousel */}
          <div className="lg:col-span-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-4"
            >
              Testimonials
            </motion.div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-10">
              What our customers say.
            </h2>

            <div className="relative min-h-[320px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  data-testid={`review-card-${idx}`}
                  className="glass p-8 sm:p-10 rounded-sm"
                >
                  <Quote className="w-10 h-10 text-[#007AFF]/40 mb-4" strokeWidth={1.2} />
                  <p className="text-white text-lg sm:text-xl font-light leading-relaxed">
                    &ldquo;{r.text}&rdquo;
                  </p>
                  <div className="mt-7 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#007AFF] to-[#003a7a] flex items-center justify-center font-display font-bold text-white">
                      {r.initial}
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm">{r.name}</div>
                      <div className="text-xs text-zinc-500">{r.role}</div>
                    </div>
                    <div className="ml-auto flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < r.rating
                              ? "text-[#FFB800] fill-[#FFB800]"
                              : "text-zinc-700"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {REVIEWS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    data-testid={`review-dot-${i}`}
                    aria-label={`Go to review ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === idx ? "w-8 bg-[#007AFF]" : "w-4 bg-white/15"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIdx((i) => (i - 1 + len) % len)}
                  data-testid="review-prev"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/5 transition-colors"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIdx((i) => (i + 1) % len)}
                  data-testid="review-next"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/5 transition-colors"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
