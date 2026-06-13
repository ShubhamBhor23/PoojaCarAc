import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * ExplodedCar — A minimal, premium animated SVG of a red Ferrari-style sports
 * car whose components separate cleanly as the user scrolls through this
 * section. Pure white background, studio-grade aesthetic.
 */
export default function ExplodedCar() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Each part has its own explosion vector
  const yBody = useTransform(scrollYProgress, [0.15, 0.6], [0, -10]);
  const yRoof = useTransform(scrollYProgress, [0.15, 0.6], [0, -90]);
  const yHood = useTransform(scrollYProgress, [0.15, 0.6], [0, -45]);
  const yEngine = useTransform(scrollYProgress, [0.15, 0.6], [0, 50]);
  const xWheelFL = useTransform(scrollYProgress, [0.15, 0.6], [0, -55]);
  const xWheelFR = useTransform(scrollYProgress, [0.15, 0.6], [0, 55]);
  const yWheels = useTransform(scrollYProgress, [0.15, 0.6], [0, 70]);
  const yMirrorL = useTransform(scrollYProgress, [0.15, 0.6], [0, -30]);
  const yMirrorR = useTransform(scrollYProgress, [0.15, 0.6], [0, -30]);
  const xMirrorL = useTransform(scrollYProgress, [0.15, 0.6], [0, -80]);
  const xMirrorR = useTransform(scrollYProgress, [0.15, 0.6], [0, 80]);
  const yWindshield = useTransform(scrollYProgress, [0.15, 0.6], [0, -65]);
  const yRearWing = useTransform(scrollYProgress, [0.15, 0.6], [0, -25]);
  const xRearWing = useTransform(scrollYProgress, [0.15, 0.6], [0, 60]);
  const yHeadlights = useTransform(scrollYProgress, [0.15, 0.6], [0, 30]);
  const xHeadlightL = useTransform(scrollYProgress, [0.15, 0.6], [0, -70]);
  const xHeadlightR = useTransform(scrollYProgress, [0.15, 0.6], [0, 70]);

  const labelOpacity = useTransform(scrollYProgress, [0.2, 0.45], [0, 1]);

  return (
    <section
      ref={ref}
      data-testid="exploded-car-section"
      className="relative bg-white py-24 sm:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-8 sm:mb-12">
          <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-4">
            Component Mastery
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-black leading-[1.02] tracking-tight">
            We know every part
            <br />
            <span className="text-zinc-400">inside out.</span>
          </h2>
          <p className="mt-6 text-zinc-600 font-light text-base sm:text-lg max-w-xl">
            Scroll to explore. Our technicians service every component
            individually — engine, suspension, electricals, A/C, body — with
            surgical precision.
          </p>
        </div>

        <div className="relative w-full aspect-[16/9] sm:aspect-[16/8]">
          <svg
            viewBox="0 0 800 360"
            className="w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Studio backdrop subtle */}
            <defs>
              <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff2b2b" />
                <stop offset="60%" stopColor="#c40000" />
                <stop offset="100%" stopColor="#7a0000" />
              </linearGradient>
              <linearGradient id="glassGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#bcd5ea" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#5a7a96" stopOpacity="0.9" />
              </linearGradient>
              <radialGradient id="wheelGrad" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#2a2a2a" />
                <stop offset="70%" stopColor="#0a0a0a" />
                <stop offset="100%" stopColor="#000000" />
              </radialGradient>
              <radialGradient id="hubGrad" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#c0c0c0" />
                <stop offset="100%" stopColor="#404040" />
              </radialGradient>
              <linearGradient id="hoodGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff3838" />
                <stop offset="100%" stopColor="#a30000" />
              </linearGradient>
            </defs>

            {/* Soft ground shadow (static) */}
            <ellipse
              cx="400"
              cy="320"
              rx="280"
              ry="10"
              fill="black"
              opacity="0.08"
            />

            {/* Roof (top) */}
            <motion.g style={{ y: yRoof }}>
              <path
                d="M310 130 Q400 90 490 130 L 470 150 Q400 120 330 150 Z"
                fill="url(#bodyGrad)"
                stroke="#5a0000"
                strokeWidth="1"
              />
              <text
                x="400"
                y="80"
                textAnchor="middle"
                fontSize="9"
                fill="#888"
                fontFamily="Outfit, sans-serif"
                style={{ opacity: 0.001 }}
              />
            </motion.g>

            {/* Windshield */}
            <motion.g style={{ y: yWindshield }}>
              <path
                d="M325 155 Q400 125 475 155 L 460 175 Q400 150 340 175 Z"
                fill="url(#glassGrad)"
                opacity="0.8"
                stroke="#3a3a3a"
                strokeWidth="0.8"
              />
            </motion.g>

            {/* Rear wing */}
            <motion.g style={{ y: yRearWing, x: xRearWing }}>
              <rect
                x="580"
                y="170"
                width="80"
                height="6"
                rx="2"
                fill="#1a1a1a"
              />
              <rect
                x="585"
                y="176"
                width="3"
                height="14"
                fill="#2a2a2a"
              />
              <rect
                x="652"
                y="176"
                width="3"
                height="14"
                fill="#2a2a2a"
              />
            </motion.g>

            {/* Mirrors */}
            <motion.g style={{ y: yMirrorL, x: xMirrorL }}>
              <ellipse cx="305" cy="175" rx="10" ry="6" fill="url(#bodyGrad)" />
            </motion.g>
            <motion.g style={{ y: yMirrorR, x: xMirrorR }}>
              <ellipse cx="495" cy="175" rx="10" ry="6" fill="url(#bodyGrad)" />
            </motion.g>

            {/* Hood */}
            <motion.g style={{ y: yHood }}>
              <path
                d="M170 200 Q200 175 280 175 L 320 195 Q 250 195 195 215 Z"
                fill="url(#hoodGrad)"
                stroke="#5a0000"
                strokeWidth="1"
              />
              {/* Hood vents */}
              <rect x="220" y="190" width="20" height="2" rx="1" fill="#1a1a1a" opacity="0.6" />
              <rect x="250" y="190" width="20" height="2" rx="1" fill="#1a1a1a" opacity="0.6" />
            </motion.g>

            {/* Headlights */}
            <motion.g style={{ y: yHeadlights, x: xHeadlightL }}>
              <ellipse cx="180" cy="210" rx="12" ry="6" fill="#fffbe6" stroke="#888" strokeWidth="0.6" />
              <ellipse cx="180" cy="210" rx="5" ry="3" fill="#fff" opacity="0.9" />
            </motion.g>
            <motion.g style={{ y: yHeadlights, x: xHeadlightR }}>
              <ellipse cx="195" cy="225" rx="10" ry="5" fill="#fffbe6" stroke="#888" strokeWidth="0.6" />
              <ellipse cx="195" cy="225" rx="4" ry="2.5" fill="#fff" opacity="0.9" />
            </motion.g>

            {/* Main body */}
            <motion.g style={{ y: yBody }}>
              <path
                d="M140 235 Q160 210 220 200 L 320 195 Q 400 178 480 195 L 580 200 Q 660 210 680 235 L 670 260 Q 640 250 580 250 L 220 250 Q 160 250 130 260 Z"
                fill="url(#bodyGrad)"
                stroke="#5a0000"
                strokeWidth="1.2"
              />
              {/* Side accent line */}
              <path
                d="M150 245 L 670 245"
                stroke="#7a0000"
                strokeWidth="1"
                strokeDasharray="2 3"
                opacity="0.6"
              />
              {/* Door split */}
              <line x1="400" y1="200" x2="400" y2="250" stroke="#5a0000" strokeWidth="0.7" opacity="0.5" />
            </motion.g>

            {/* Engine block (under body, drops down on scroll) */}
            <motion.g style={{ y: yEngine }}>
              <rect x="350" y="260" width="100" height="30" rx="3" fill="#2a2a2a" stroke="#444" />
              <rect x="358" y="266" width="14" height="18" fill="#1a1a1a" />
              <rect x="378" y="266" width="14" height="18" fill="#1a1a1a" />
              <rect x="398" y="266" width="14" height="18" fill="#1a1a1a" />
              <rect x="418" y="266" width="14" height="18" fill="#1a1a1a" />
              <circle cx="365" cy="275" r="3" fill="#c0c0c0" />
              <circle cx="435" cy="275" r="3" fill="#c0c0c0" />
            </motion.g>

            {/* Front-Left Wheel */}
            <motion.g style={{ y: yWheels, x: xWheelFL }}>
              <circle cx="230" cy="275" r="32" fill="url(#wheelGrad)" />
              <circle cx="230" cy="275" r="16" fill="url(#hubGrad)" />
              <circle cx="230" cy="275" r="4" fill="#0a0a0a" />
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <rect
                  key={a}
                  x="228"
                  y="265"
                  width="4"
                  height="14"
                  fill="#8a8a8a"
                  transform={`rotate(${a} 230 275)`}
                />
              ))}
            </motion.g>

            {/* Front-Right Wheel (back wheel on the right side of car) */}
            <motion.g style={{ y: yWheels, x: xWheelFR }}>
              <circle cx="585" cy="275" r="32" fill="url(#wheelGrad)" />
              <circle cx="585" cy="275" r="16" fill="url(#hubGrad)" />
              <circle cx="585" cy="275" r="4" fill="#0a0a0a" />
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <rect
                  key={a}
                  x="583"
                  y="265"
                  width="4"
                  height="14"
                  fill="#8a8a8a"
                  transform={`rotate(${a} 585 275)`}
                />
              ))}
            </motion.g>

            {/* Labels — appear after explosion */}
            <motion.g
              style={{ opacity: labelOpacity }}
              fontFamily="Outfit, sans-serif"
              fill="#888"
              fontSize="10"
            >
              <text x="400" y="55" textAnchor="middle">ROOF</text>
              <text x="400" y="105" textAnchor="middle">WINDSHIELD</text>
              <text x="245" y="155" textAnchor="middle">HOOD</text>
              <text x="115" y="215" textAnchor="middle">HEADLAMPS</text>
              <text x="690" y="155" textAnchor="middle">REAR WING</text>
              <text x="400" y="335" textAnchor="middle">ENGINE BLOCK</text>
              <text x="160" y="345" textAnchor="middle">WHEELS</text>
              <text x="640" y="345" textAnchor="middle">WHEELS</text>
              <text x="210" y="160" textAnchor="middle">MIRROR</text>
              <text x="590" y="160" textAnchor="middle">MIRROR</text>
            </motion.g>

            {/* Connecting dashed guides (subtle) */}
            <motion.g style={{ opacity: labelOpacity }} stroke="#cccccc" strokeDasharray="2 3" strokeWidth="0.6" fill="none">
              <line x1="400" y1="60" x2="400" y2="80" />
              <line x1="400" y1="110" x2="400" y2="130" />
            </motion.g>
          </svg>
        </div>

        <div className="mt-8 text-center text-xs uppercase tracking-[0.3em] text-zinc-500">
          Scroll to explode · Studio-grade precision
        </div>
      </div>
    </section>
  );
}
