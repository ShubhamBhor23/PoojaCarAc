import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check } from "lucide-react";
import { WHY_US, COUNTERS } from "@/lib/constants";

function AnimatedCounter({ value, suffix = "", duration = 1.8 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setV(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      {v.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      data-testid="why-us-section"
      className="relative py-24 sm:py-32 bg-[#0a0a0a] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-4">
              Why Choose Us
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.05] tracking-tight">
              Built on trust.
              <br />
              Backed by precision.
            </h2>
            <p className="mt-6 text-zinc-400 font-light leading-relaxed">
              Every job at Pooja Car A/C is treated like our own. We use genuine
              parts, latest diagnostic tools and transparent pricing — so you
              drive away confident, every single time.
            </p>
          </motion.div>

          {/* Right list */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/5 border border-white/5">
            {WHY_US.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                data-testid={`why-us-item-${i}`}
                className="bg-[#0a0a0a] p-6 flex items-start gap-4 group hover:bg-[#0e0e0e] transition-colors"
              >
                <div className="mt-1 w-6 h-6 rounded-full bg-[#007AFF]/15 border border-[#007AFF]/40 flex items-center justify-center shrink-0 group-hover:bg-[#007AFF] group-hover:border-[#007AFF] transition-colors">
                  <Check
                    className="w-3.5 h-3.5 text-[#007AFF] group-hover:text-white transition-colors"
                    strokeWidth={3}
                  />
                </div>
                <span className="text-white font-medium text-[15px]">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Counters */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {COUNTERS.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-testid={`counter-${i}`}
              className="bg-[#0a0a0a] p-6 sm:p-10"
            >
              <div className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight sm:tracking-tighter leading-none tabular-nums break-words">
                <AnimatedCounter value={c.value} suffix={c.suffix} />
              </div>
              <div className="mt-3 text-[11px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] text-zinc-500 leading-snug">
                {c.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
