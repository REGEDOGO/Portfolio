"use client";

import { motion, useReducedMotion } from "framer-motion";

// liście laurowej — pozycje deterministyczne (bez Math.random, spójne SSR)
const LEFT_LEAVES = [
  { x: 22, y: 150, r: -52 },
  { x: 14, y: 174, r: -38 },
  { x: 10, y: 200, r: -16 },
  { x: 13, y: 226, r: 8 },
  { x: 20, y: 248, r: 30 },
];

const RIGHT_LEAVES = LEFT_LEAVES.map((l) => ({ ...l, x: 240 - l.x, r: -l.r }));

const SHIELD_OUTER =
  "M46 46 H194 C200 46 204 50 204 56 V128 C204 196 162 238 120 264 C78 238 36 196 36 128 V56 C36 50 40 46 46 46 Z";
const SHIELD_INNER =
  "M54 58 H186 C192 58 196 62 196 68 V128 C196 188 158 226 120 250 C82 226 44 188 44 128 V68 C44 62 48 58 54 58 Z";

export default function Crest({ initials }: { initials: string }) {
  const reduce = useReducedMotion();

  // animacja „kreślenia" obrysu
  const p = (delay: number, dur = 1): Record<string, unknown> => ({
    initial: reduce ? false : { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: {
      pathLength: { duration: dur, delay, ease: "easeInOut" },
      opacity: { duration: 0.3, delay: delay + dur * 0.6 },
    },
  });

  const fade = (delay: number): Record<string, unknown> => ({
    initial: reduce ? false : { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.4, delay },
  });

  return (
    <motion.div
      animate={reduce ? undefined : { y: [0, -9, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.svg
        viewBox="0 0 240 300"
        className="crest"
        role="img"
        aria-label={`Herb z monogramem ${initials}`}
        initial={reduce ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <defs>
          <linearGradient id="crestShield" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1c3568" stopOpacity="0.9" />
            <stop offset="1" stopColor="#0a1326" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="crestChief" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2c4fa0" stopOpacity="0.5" />
            <stop offset="1" stopColor="#16294f" stopOpacity="0.5" />
          </linearGradient>
          <radialGradient id="crestGlow" cx=".5" cy=".45" r=".62">
            <stop offset="0" stopColor="#5b8df0" stopOpacity=".25" />
            <stop offset="1" stopColor="#5b8df0" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* poświata za tarczą */}
        <ellipse cx="120" cy="150" rx="112" ry="128" fill="url(#crestGlow)" />

        {/* korona */}
        <motion.path
          d="M84 32 L84 16 L100 26 L120 8 L140 26 L156 16 L156 32 Z"
          fill="rgba(70,110,210,.38)"
          stroke="rgba(160,195,255,.85)"
          strokeWidth="1.2"
          {...p(0.15, 0.6)}
        />
        <motion.circle cx="84" cy="14" r="3" fill="#9dc0ff" {...fade(0.7)} />
        <motion.circle cx="120" cy="6" r="3.4" fill="#9dc0ff" {...fade(0.8)} />
        <motion.circle cx="156" cy="14" r="3" fill="#9dc0ff" {...fade(0.7)} />
        <motion.rect
          x="82"
          y="32"
          width="76"
          height="9"
          rx="2"
          fill="rgba(70,110,210,.35)"
          stroke="rgba(160,195,255,.6)"
          strokeWidth="1"
          {...p(0.25, 0.5)}
        />

        {/* wawrzyn lewy i prawy */}
        <motion.path
          d="M40 128 C16 162 14 210 42 254"
          stroke="rgba(150,185,245,.8)"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
          {...p(0.9, 1.1)}
        />
        <motion.path
          d="M200 128 C224 162 226 210 198 254"
          stroke="rgba(150,185,245,.8)"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
          {...p(1.0, 1.1)}
        />
        {LEFT_LEAVES.map((l, i) => (
          <motion.ellipse
            key={`l${i}`}
            cx={l.x}
            cy={l.y}
            rx="11"
            ry="4.5"
            fill="rgba(80,120,220,.35)"
            stroke="rgba(150,185,245,.5)"
            strokeWidth="0.8"
            transform={`rotate(${l.r} ${l.x} ${l.y})`}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 1.4 + i * 0.09 }}
          />
        ))}
        {RIGHT_LEAVES.map((l, i) => (
          <motion.ellipse
            key={`r${i}`}
            cx={l.x}
            cy={l.y}
            rx="11"
            ry="4.5"
            fill="rgba(80,120,220,.35)"
            stroke="rgba(150,185,245,.5)"
            strokeWidth="0.8"
            transform={`rotate(${l.r} ${l.x} ${l.y})`}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 1.45 + i * 0.09 }}
          />
        ))}

        {/* tarcza */}
        <motion.path
          d={SHIELD_OUTER}
          fill="url(#crestShield)"
          stroke="rgba(160,195,255,.9)"
          strokeWidth="1.6"
          {...p(0.2, 1.3)}
        />
        <motion.path
          d={SHIELD_INNER}
          fill="none"
          stroke="rgba(130,165,240,.45)"
          strokeWidth="1"
          {...p(0.5, 1.2)}
        />

        {/* głowa tarczy (chief) z pasami */}
        <motion.rect
          x="40"
          y="46"
          width="160"
          height="38"
          fill="url(#crestChief)"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        />
        {[82, 114, 146, 178].map((x, i) => (
          <motion.rect
            key={x}
            x={x}
            y="46"
            width="9"
            height="38"
            fill="rgba(140,180,255,.55)"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 1.25 + i * 0.09 }}
          />
        ))}
        <motion.path
          d="M40 84 H200"
          stroke="rgba(140,180,255,.6)"
          strokeWidth="1.4"
          {...p(1.3, 0.5)}
        />

        {/* monogram */}
        <motion.text
          x="120"
          y="172"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="60"
          fill="#d8e6ff"
          style={{ fontFamily: "var(--font-serif), Georgia, serif", fontWeight: 600, letterSpacing: "0.04em" }}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.7 }}
        >
          {initials}
        </motion.text>
        <motion.path
          d="M86 206 C102 216 138 216 154 206"
          stroke="rgba(140,180,255,.55)"
          strokeWidth="1.1"
          fill="none"
          strokeLinecap="round"
          {...p(1.85, 0.5)}
        />
        <motion.path
          d="M120 213 L125 218 L120 223 L115 218 Z"
          fill="rgba(160,195,255,.7)"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 2.2 }}
        />
      </motion.svg>
    </motion.div>
  );
}
