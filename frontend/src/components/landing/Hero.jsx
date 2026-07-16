import { motion, useScroll, useTransform } from "framer-motion";
import {
  Phone,
  MessageCircle,
  Star,
  Clock,
  ShieldCheck,
  Snowflake,
  Wrench,
  Zap,
  ArrowRight,
} from "lucide-react";
import { BUSINESS, WHATSAPP_LINK, CALL_LINK } from "@/lib/constants";

const HERO_BG =
  "https://images.unsplash.com/photo-1760713164476-7eb5063b3d07?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBjYXIlMjBkYXJrJTIwY2luZW1hdGljfGVufDB8fHx8MTc4MTMyOTY5Mnww&ixlib=rb-4.1.0&q=85";

const floatCards = [
  {
    icon: Snowflake,
    title: "A/C Diagnostics",
    sub: "Cold in 45 mins",
    pos: "top-[18%] right-[6%] hidden md:flex",
    delay: 0.2,
  },
  {
    icon: Wrench,
    title: "Engine Overhaul",
    sub: "Genuine parts only",
    pos: "top-[55%] right-[14%] hidden lg:flex",
    delay: 0.5,
  },
  {
    icon: Zap,
    title: "Electrical Scan",
    sub: "OBD-II certified",
    pos: "top-[35%] right-[2%] hidden xl:flex",
    delay: 0.8,
  },
];

export default function Hero() {
  return (
    <HeroInner />
  );
}

function HeroInner() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 140]);
  const bgScale = useTransform(scrollY, [0, 800], [1.05, 1.18]);
  const contentY = useTransform(scrollY, [0, 600], [0, 60]);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      {/* Background — scroll parallax */}
      <motion.div className="absolute inset-0" style={{ y: bgY, scale: bgScale }}>
        <img
          src={HERO_BG}
          alt="Premium luxury car at night"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/50 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/30 to-transparent" />
      </motion.div>

      {/* Subtle blue glow */}
      <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] rounded-full bg-[#007AFF]/15 blur-[160px] pointer-events-none" />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-36 sm:pt-40 pb-32 lg:pb-20 min-h-screen flex flex-col justify-center"
      >
        {/* Trust pills */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap items-center gap-3 mb-8"
        >
          <div
            data-testid="hero-rating-badge"
            className="flex items-center gap-2 px-3.5 py-1.5 glass rounded-full"
          >
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(BUSINESS.rating)
                      ? "text-[#FFB800] fill-[#FFB800]"
                      : "text-zinc-600"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-white font-medium">
              {BUSINESS.rating} · Google Rated
            </span>
          </div>
          <div
            data-testid="hero-experience-badge"
            className="flex items-center gap-2 px-3.5 py-1.5 glass rounded-full"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#007AFF]" strokeWidth={2} />
            <span className="text-xs text-white font-medium">
              {BUSINESS.yearsExperience}+ Years of Trust
            </span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 glass rounded-full">
            <Clock className="w-3.5 h-3.5 text-[#007AFF]" strokeWidth={2} />
            <span className="text-xs text-white font-medium">{BUSINESS.hoursShort}</span>
          </div>
        </motion.div>

        {/* Overline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-5"
        >
          {BUSINESS.fullName}
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[88px] font-extrabold leading-[0.95] tracking-tight text-white max-w-4xl"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
          }}
        >
          {["Complete Car Care", "Under One Roof"].map((line, li) => (
            <span
              key={li}
              className="block overflow-hidden"
              style={{ paddingBottom: "0.08em" }}
            >
              <motion.span
                className="block"
                variants={{
                  hidden: { y: "110%" },
                  show: {
                    y: "0%",
                    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              >
                {li === 1 ? (
                  <>
                    <span className="text-gradient-silver">Under One</span>{" "}
                    <span className="relative inline-block">
                      <span className="relative">
                        Roof
                        <svg
                          viewBox="0 0 200 12"
                          className="absolute -bottom-2 left-0 w-full h-3"
                          preserveAspectRatio="none"
                        >
                          <motion.path
                            d="M2 8 Q 100 -2 198 6"
                            stroke="#007AFF"
                            strokeWidth="3"
                            fill="none"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.4, delay: 1.3, ease: "easeOut" }}
                          />
                        </svg>
                      </span>
                      .
                    </span>
                  </>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 max-w-2xl text-base sm:text-lg font-light text-zinc-300 leading-relaxed"
        >
          <span className="text-white font-medium">{BUSINESS.subTagline}</span>
          <br className="hidden sm:block" />
          From A/C servicing to engine repairs, suspension, electricals,
          accidental repairs and insurance claims — we keep your vehicle at its best.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href={WHATSAPP_LINK(
              `Hi! I'd like to book a service for my car at ${BUSINESS.shortName}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="hero-book-service"
            className="shine-overlay group flex items-center gap-3 px-7 py-4 bg-[#007AFF] text-white font-medium rounded-sm shadow-[0_12px_30px_rgba(0,122,255,0.35)] hover:translate-y-[-2px] transition-transform"
          >
            <MessageCircle className="w-5 h-5" strokeWidth={1.8} />
            Book Service
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href={CALL_LINK}
            data-testid="hero-call-now"
            className="flex items-center gap-3 px-6 py-4 border border-white/15 text-white rounded-sm hover:bg-white/5 transition-colors"
          >
            <Phone className="w-5 h-5" strokeWidth={1.7} />
            <span className="flex flex-col items-start leading-tight">
              <span className="text-[10px] uppercase tracking-widest text-zinc-400">Call Now</span>
              <span className="font-medium">{BUSINESS.phoneShort}</span>
            </span>
          </a>
          <a
            href={`tel:${BUSINESS.phone2Raw}`}
            data-testid="hero-call-now-2"
            className="flex items-center gap-3 px-6 py-4 border border-white/15 text-white rounded-sm hover:bg-white/5 transition-colors"
          >
            <Phone className="w-5 h-5" strokeWidth={1.7} />
            <span className="flex flex-col items-start leading-tight">
              <span className="text-[10px] uppercase tracking-widest text-zinc-400">Or Call</span>
              <span className="font-medium">{BUSINESS.phone2Short}</span>
            </span>
          </a>
        </motion.div>

        {/* Bottom info row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-sm overflow-hidden max-w-3xl"
        >
          {[
            ["24+", "Years"],
            ["24K+", "Vehicles Serviced"],
            ["4.2★", "Google Rated"],
            ["3.2K+", "Insurance Claims"],
          ].map(([v, l]) => (
            <div
              key={l}
              className="bg-black/60 backdrop-blur-md px-5 py-4"
            >
              <div className="font-display text-2xl font-bold text-white">{v}</div>
              <div className="text-[11px] uppercase tracking-wider text-zinc-500 mt-0.5">
                {l}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Floating service cards */}
      {floatCards.map((c, i) => {
        const Icon = c.icon;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: c.delay }}
            className={`absolute ${c.pos} z-10 float-slow`}
            data-testid={`hero-float-card-${i}`}
          >
            <div className="glass px-5 py-4 rounded-md flex items-center gap-3 min-w-[200px]">
              <div className="w-10 h-10 rounded-md bg-[#007AFF]/15 border border-[#007AFF]/30 flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#007AFF]" strokeWidth={1.6} />
              </div>
              <div>
                <div className="text-white font-medium text-sm">{c.title}</div>
                <div className="text-[11px] text-zinc-400">{c.sub}</div>
              </div>
            </div>
          </motion.div>
        );
      })}

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[#007AFF] to-transparent" />
      </motion.div>
    </section>
  );
}
