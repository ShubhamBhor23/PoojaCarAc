import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, FileText } from "lucide-react";
import { INSURANCE_STEPS, WHATSAPP_LINK } from "@/lib/constants";
import { SERVICE_DETAILS } from "@/lib/services-detail";
import ServiceDetailModal from "@/components/landing/ServiceDetailModal";

export default function InsuranceTimeline() {
  const [open, setOpen] = useState(false);
  return (
    <section
      id="insurance"
      data-testid="insurance-section"
      className="relative py-24 sm:py-32 bg-[#0a0a0a] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            Insurance Claim Assistance
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.02] tracking-tight">
            Stress-Free
            <br />
            <span className="text-zinc-500">Insurance Claim Processing.</span>
          </h2>
          <p className="mt-6 text-zinc-400 font-light max-w-xl">
            From the moment your car arrives until it&apos;s handed back to you, we
            handle every step of the claim — so you don&apos;t have to.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line - desktop & mobile */}
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-white/10 sm:-translate-x-px" />
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            style={{ originY: 0 }}
            className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#007AFF] via-[#007AFF] to-transparent sm:-translate-x-px"
          />

          <div className="space-y-12 sm:space-y-20">
            {INSURANCE_STEPS.map((step, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: left ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  data-testid={`insurance-step-${i}`}
                  className="relative grid sm:grid-cols-2 gap-6 sm:gap-12 items-center"
                >
                  {/* Dot */}
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                      className="w-4 h-4 rounded-full bg-[#007AFF] shadow-[0_0_20px_rgba(0,122,255,0.7)] flex items-center justify-center"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </motion.div>
                  </div>

                  <div
                    className={`pl-16 sm:pl-0 ${
                      left ? "sm:text-right sm:pr-12" : "sm:order-2 sm:pl-12"
                    }`}
                  >
                    <div className="text-xs font-mono text-[#007AFF] mb-2">
                      STEP 0{i + 1}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-zinc-400 font-light text-sm sm:text-base max-w-md sm:ml-auto sm:mr-0">
                      {step.desc}
                    </p>
                  </div>

                  <div className={`${left ? "sm:order-2" : ""} hidden sm:block`} />
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 flex flex-wrap justify-center gap-3"
        >
          <a
            href={WHATSAPP_LINK(
              "Hi! I need help with an insurance claim for my vehicle."
            )}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="insurance-cta"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#007AFF] text-white font-medium rounded-sm shadow-[0_12px_30px_rgba(0,122,255,0.3)] hover:translate-y-[-2px] transition-transform"
          >
            <ShieldCheck className="w-5 h-5" strokeWidth={1.8} />
            Start a Claim on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            data-testid="insurance-details-cta"
            className="inline-flex items-center gap-3 px-8 py-4 border border-white/15 text-white rounded-sm hover:bg-white/5 transition-colors"
          >
            <FileText className="w-5 h-5" strokeWidth={1.7} />
            View Insurance Details
          </button>
        </motion.div>
      </div>

      <ServiceDetailModal
        open={open}
        onClose={() => setOpen(false)}
        service={{ id: "insurance" }}
        detail={SERVICE_DETAILS.insurance}
      />
    </section>
  );
}
