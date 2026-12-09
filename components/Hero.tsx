"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Crest from "./Crest";
import { CornerOrnament, Flourish } from "./Ornaments";
import { site } from "@/config/site";

// deterministyczne pozycje cząstek (spójne między SSR a klientem)
const PARTICLES = [
  { top: "14%", left: "7%", size: 5, dur: 5.4, delay: 0.3 },
  { top: "24%", left: "88%", size: 4, dur: 6.6, delay: 1.1 },
  { top: "38%", left: "14%", size: 3, dur: 4.8, delay: 0.7 },
  { top: "9%", left: "34%", size: 3, dur: 7.2, delay: 1.9 },
  { top: "62%", left: "6%", size: 5, dur: 6.0, delay: 0.2 },
  { top: "72%", left: "22%", size: 3, dur: 5.6, delay: 1.5 },
  { top: "56%", left: "92%", size: 4, dur: 6.8, delay: 0.9 },
  { top: "82%", left: "68%", size: 5, dur: 5.2, delay: 1.3 },
  { top: "68%", left: "80%", size: 3, dur: 7.4, delay: 0.5 },
  { top: "30%", left: "60%", size: 3, dur: 6.2, delay: 1.7 },
  { top: "18%", left: "70%", size: 4, dur: 5.8, delay: 0.6 },
  { top: "44%", left: "84%", size: 3, dur: 6.4, delay: 2.1 },
  { top: "88%", left: "12%", size: 4, dur: 5.9, delay: 1.0 },
  { top: "6%", left: "52%", size: 3, dur: 7.6, delay: 0.4 },
];

export default function Hero() {
  const reduce = useReducedMotion();

  // subtelna paralaksa podążająca za kursorem
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 16 });
  const sy = useSpring(my, { stiffness: 55, damping: 16 });
  const crestX = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const crestY = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const textX = useTransform(sx, [-0.5, 0.5], [8, -8]);

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const onMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="start"
      className="hero"
      onMouseMove={reduce ? undefined : onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {/* tło: poświaty i rogi */}
      <span className="hero-glow g1" aria-hidden="true" />
      <span className="hero-glow g2" aria-hidden="true" />
      <CornerOrnament className="hero-corner tl" />
      <CornerOrnament className="hero-corner br" />

      {/* unoszące się cząstki */}
      {PARTICLES.map((particle, i) => (
        <motion.span
          key={i}
          className="particle"
          style={{
            top: particle.top,
            left: particle.left,
            width: particle.size,
            height: particle.size,
          }}
          animate={
            reduce
              ? undefined
              : { y: [0, -20, 0], opacity: [0.15, 0.8, 0.15] }
          }
          transition={{
            duration: particle.dur,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          aria-hidden="true"
        />
      ))}

      {/* herb z monogramem */}
      <motion.div className="hero-crest-wrap" style={{ x: crestX, y: crestY }}>
        <Crest initials={site.owner.initials} />
      </motion.div>

      <motion.div style={{ x: reduce ? 0 : textX }}>
        <motion.p
          className="eyebrow hero-overline"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          Portfolio · Twórca stron internetowych
        </motion.p>

        <motion.h1
          className="hero-name"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.85 }}
        >
          {site.owner.firstName} <em>{site.owner.lastName}</em>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.2 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <Flourish className="flourish hero-fl-el" />
        </motion.div>

        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.62, duration: 0.75 }}
        >
          {site.hero.tagline}
        </motion.p>

        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.74, duration: 0.75 }}
          style={{ marginTop: 10, color: "#b9d0f5" }}
        >
          „{site.hero.motto}”
        </motion.p>

        <motion.p
          className="hero-bio"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.75 }}
        >
          {site.owner.description}
        </motion.p>
      </motion.div>

      <motion.div
        className="hero-buttons"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.7 }}
      >
        <a className="btn btn-primary" href="#oferta">
          Zobacz ofertę
        </a>
        <a className="btn btn-ghost" href="#kontakt">
          Skontaktuj się
        </a>
      </motion.div>

      <motion.a
        href="#oferta"
        className="scroll-hint"
        aria-label="Przewiń do sekcji oferty"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <span>Przewiń</span>
        <span className="wire" />
      </motion.a>
    </section>
  );
}
