"use client";

import { useEffect } from "react";

export type LightboxItem = {
  src: string;
  alt: string;
  caption?: string;
};

type LightboxProps = {
  src?: string | null;
  items?: LightboxItem[];
  index?: number;
  onIndexChange?: (nextIndex: number) => void;
  alt?: string;
  caption?: string;
  onClose: () => void;
};

export default function Lightbox({
  src,
  items,
  index = 0,
  onIndexChange,
  alt = "",
  caption,
  onClose,
}: LightboxProps) {
  const list: LightboxItem[] =
    items && items.length > 0
      ? items
      : src
        ? [{ src, alt, caption }]
        : [];
  const isOpen = list.length > 0;
  const safeIndex =
    list.length > 0 ? ((index % list.length) + list.length) % list.length : 0;
  const activeItem = list[safeIndex] ?? null;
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

  if (!activeItem) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.alt}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox-close"
        onClick={onClose}
        aria-label="Zamknij podgląd pełnoekranowy"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 6 L18 18 M18 6 L6 18"
            stroke="currentColor"
            strokeWidth="1.75"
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
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M15 6 L9 12 L15 18"
                stroke="currentColor"
                strokeWidth="1.75"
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
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M9 6 L15 12 L9 18"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </>
      ) : null}

      <figure
        className="lightbox-figure"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={activeItem.src}
          alt={activeItem.alt}
          className="lightbox-img"
        />
        {activeItem.caption || hasMultiple ? (
          <figcaption className="lightbox-caption">
            <span>{activeItem.caption}</span>
            {hasMultiple ? (
              <span className="lightbox-counter">
                {safeIndex + 1} / {list.length}
              </span>
            ) : null}
          </figcaption>
        ) : null}
      </figure>
    </div>
  );
}
