"use client";

import { motion } from "framer-motion";
import { Flourish } from "./Ornaments";

// Nagłówek sekcji: nadtytuł, tytuł, floresz i opcjonalny wstęp
export default function SectionHeading({
  eyebrow,
  title,
  lead,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "shead shead--compact" : "shead"}>
      <motion.p
        className="eyebrow"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        className={compact ? "h2 h2--compact" : "h2"}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.08 }}
      >
        {title}
      </motion.h2>
      <motion.div
        className="flourish-box"
        initial={{ opacity: 0, scaleX: 0.3 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.16 }}
      >
        <Flourish className="flourish" />
      </motion.div>
      {lead ? (
        <motion.p
          className="lead"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.22 }}
        >
          {lead}
        </motion.p>
      ) : null}
    </div>
  );
}
