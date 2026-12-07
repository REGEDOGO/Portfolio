"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

type LightboxProps = {
  src?: string | null;
  images?: string[];
  index?: number;
  onIndexChange?: (nextIndex: number) => void;
  alt: string;
  caption?: string;
  onClose: () => void;
};

export default function Lightbox({
  src,
  images,
  index = 0,
  onIndexChange,
  alt,
  caption,
  onClose,
}: LightboxProps) {
  const list = images && images.length > 0 ? images : src ? [src] : [];
  const isOpen = list.length > 0;
  const safeIndex = list.length > 0 ? ((index % list.length) + list.length) % list.length : 0;
  const activeSrc = list[safeIndex] ?? null;
  const hasMultiple = list.length > 1 && typeof onIndexChange === "function";

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (hasMultiple && e.key === "ArrowLeft") {
        onIndexChange((safeIndex - 1 + list.length) % list.length);
      }
      if (hasMultiple && e.key === "ArrowRight") {
        onIndexChange((safeIndex + 1) % list.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, hasMultiple, safeIndex, list.length, onClose, onIndexChange]);

  return (
    <AnimatePresence>
      {activeSrc ? (
        <motion.div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label="Zamknij podgląd pełnoekranowy"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 6 L18 18 M18 6 L6 18"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {hasMultiple ? (
            <>
              <button
                type="button"
                className="lightbox-arrow lightbox-arrow--prev"
                onClick={(e) => {
                  e.stopPropagation();
                  onIndexChange((safeIndex - 1 + list.length) % list.length);
                }}
                aria-label="Poprzednie zdjęcie"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M15 6 L9 12 L15 18"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                className="lightbox-arrow lightbox-arrow--next"
                onClick={(e) => {
                  e.stopPropagation();
                  onIndexChange((safeIndex + 1) % list.length);
                }}
                aria-label="Następne zdjęcie"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 6 L15 12 L9 18"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </>
          ) : null}

          <motion.figure
            key={activeSrc}
            className="lightbox-figure"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={activeSrc} alt={alt} className="lightbox-img" />
            {caption || hasMultiple ? (
              <figcaption className="lightbox-caption">
                {caption}
                {hasMultiple ? (
                  <span className="lightbox-counter">
                    {caption ? " · " : ""}
                    {safeIndex + 1} / {list.length}
                  </span>
                ) : null}
              </figcaption>
            ) : null}
          </motion.figure>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
