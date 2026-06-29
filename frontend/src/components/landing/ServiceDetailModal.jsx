import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, AlertCircle, Wrench, ShieldCheck, MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/constants";

/**
 * ServiceDetailModal — Rich, scrollable detail panel for each service.
 * Opens from "Learn More" on a ServiceCard.
 */
export default function ServiceDetailModal({ open, onClose, service, detail }) {
  // Lock body scroll while open
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const onEsc = (e) => e.key === "Escape" && onClose();
      window.addEventListener("keydown", onEsc);
      return () => {
        document.body.style.overflow = prev;
        window.removeEventListener("keydown", onEsc);
      };
    }
  }, [open, onClose]);

  if (!detail) return null;

  const whatsappMsg = `Hi! I'm interested in: ${detail.title}. Could you share more details?`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={onClose}
          data-testid={`service-modal-${service?.id}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] glass rounded-sm border border-white/10 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="relative px-6 sm:px-10 py-7 border-b border-white/8 bg-gradient-to-b from-[#0a0a0a]/80 to-transparent shrink-0">
              <button
                onClick={onClose}
                data-testid="service-modal-close"
                aria-label="Close"
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-3">
                Service Details
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight pr-12">
                {detail.title}
              </h3>
              {detail.subtitle && (
                <div className="mt-2 text-sm sm:text-base text-zinc-400">
                  {detail.subtitle}
                </div>
              )}
            </div>

            {/* Body — scrollable */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-10 py-8 space-y-10">
              {detail.intro && (
                <p className="text-zinc-300 font-light text-base leading-relaxed">
                  {detail.intro}
                </p>
              )}

              {/* Sections */}
              {detail.sections?.map((sec, i) => (
                <div key={i} className="space-y-4">
                  {sec.heading && (
                    <h4 className="font-display text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
                      <Wrench className="w-4 h-4 text-[#007AFF]" strokeWidth={2} />
                      {sec.heading}
                    </h4>
                  )}
                  {sec.body && (
                    <p className="text-zinc-400 font-light leading-relaxed">
                      {sec.body}
                    </p>
                  )}
                  {sec.list && sec.list.length > 0 && (
                    <div>
                      {sec.listLabel && (
                        <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
                          {sec.listLabel}
                        </div>
                      )}
                      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                        {sec.list.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-zinc-300"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#007AFF] mt-0.5 shrink-0"
                              strokeWidth={2}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {sec.symptoms && sec.symptoms.length > 0 && (
                    <div className="mt-4 p-4 rounded-sm border border-amber-500/15 bg-amber-500/[0.03]">
                      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-amber-400/90 mb-3">
                        <AlertCircle className="w-3.5 h-3.5" />
                        Common Symptoms
                      </div>
                      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5">
                        {sec.symptoms.map((s) => (
                          <li
                            key={s}
                            className="text-sm text-zinc-300 flex items-start gap-2"
                          >
                            <span className="text-amber-400/80 mt-1">•</span>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}

              {/* Parts */}
              {detail.parts && detail.parts.length > 0 && (
                <div>
                  <h4 className="font-display text-xl font-bold text-white flex items-center gap-3 mb-4">
                    <Wrench className="w-4 h-4 text-[#007AFF]" strokeWidth={2} />
                    Parts Commonly Repaired or Replaced
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {detail.parts.map((p) => (
                      <span
                        key={p}
                        className="px-3 py-1.5 text-xs bg-white/5 border border-white/8 text-zinc-300 rounded-sm"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Why Choose */}
              {detail.why && detail.why.length > 0 && (
                <div className="mt-4 p-5 sm:p-6 rounded-sm border border-[#007AFF]/20 bg-[#007AFF]/[0.04]">
                  <h4 className="font-display text-xl font-bold text-white flex items-center gap-3 mb-4">
                    <ShieldCheck className="w-4 h-4 text-[#007AFF]" strokeWidth={2} />
                    Why Choose Pooja Car AC?
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {detail.why.map((w) => (
                      <li
                        key={w}
                        className="flex items-start gap-2.5 text-sm text-zinc-200"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#007AFF] mt-0.5 shrink-0"
                          strokeWidth={2}
                        />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Footer CTA */}
            <div className="shrink-0 border-t border-white/8 px-6 sm:px-10 py-5 bg-black/40 flex flex-col sm:flex-row gap-3 items-center justify-between">
              <div className="text-xs text-zinc-500">
                Need a quote? Our team responds within minutes on WhatsApp.
              </div>
              <a
                href={WHATSAPP_LINK(whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="service-modal-cta"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#007AFF] hover:brightness-110 text-white text-sm font-medium rounded-sm shadow-[0_8px_24px_rgba(0,122,255,0.3)] transition-all"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
                Enquire on WhatsApp
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
