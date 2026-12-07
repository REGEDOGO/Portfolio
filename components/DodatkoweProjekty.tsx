"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Lightbox, { type LightboxItem } from "./Lightbox";
import { site, type Project, type ProjectImage } from "@/config/site";

type LightboxState = {
  items: LightboxItem[];
  index: number;
};

function ExtraProjectRow({
  project,
  index,
  onOpenGallery,
}: {
  project: Project;
  index: number;
  onOpenGallery: (state: LightboxState) => void;
}) {
  const gallery: ProjectImage[] =
    project.images && project.images.length > 0
      ? project.images
      : project.image
        ? [project.image]
        : [];
  const [slide, setSlide] = useState(0);
  const hasMultiple = gallery.length > 1;
  const activeImage = gallery[slide];

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlide((s) => (s - 1 + gallery.length) % gallery.length);
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlide((s) => (s + 1) % gallery.length);
  };

  return (
    <motion.article
      className="extra-item"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      {activeImage ? (
        <div className="extra-media">
          <button
            type="button"
            className="extra-img-btn"
            onClick={() =>
              onOpenGallery({
                items: gallery.map((img) => ({
                  src: img.src,
                  alt: img.alt,
                  caption: img.caption ?? project.title,
                })),
                index: slide,
              })
            }
            aria-label={`Powiększ zdjęcie na pełny ekran: ${activeImage.caption ?? activeImage.alt}`}
          >
            <img src={activeImage.src} alt={activeImage.alt} className="extra-img" />
          </button>

          {hasMultiple ? (
            <>
              <button
                type="button"
                className="extra-arrow extra-arrow--prev"
                onClick={prevSlide}
                aria-label="Poprzednie zdjęcie"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M15 6 L9 12 L15 18"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                className="extra-arrow extra-arrow--next"
                onClick={nextSlide}
                aria-label="Następne zdjęcie"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 6 L15 12 L9 18"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <span className="extra-counter" aria-hidden="true">
                {slide + 1}/{gallery.length}
              </span>
            </>
          ) : null}
        </div>
      ) : null}

      <div className="extra-body">
        <div className="extra-meta">
          <span className="extra-index">{String(index + 1).padStart(2, "0")}</span>
          <div className="extra-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="extra-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <h3 className="extra-title">{project.title}</h3>
        <p className="extra-desc">{project.desc}</p>

        {project.note ? <p className="extra-note">{project.note}</p> : null}
      </div>

      {project.url ? (
        <div className="extra-action">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="extra-link"
          >
            Przejdź na stronę →
          </a>
        </div>
      ) : null}
    </motion.article>
  );
}

export default function DodatkoweProjekty() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  if (site.extraProjects.length === 0) return null;

  return (
    <section id="dodatkowe" className="extra-section">
      <div className="container">
        <header className="extra-head">
          <p className="extra-eyebrow">Zaplecze techniczne · Poza tworzeniem stron</p>
          <h2 className="extra-heading">Dodatkowe projekty i doświadczenie</h2>
          <p className="extra-lead">
            Głównie zajmuję się tworzeniem stron internetowych, ale poniżej znajdziesz kilka
            pobocznych projektów — aplikacji desktopowych, gier i twórczości — pokazujących szersze
            możliwości programistyczne.
          </p>
        </header>

        <div className="extra-list">
          {site.extraProjects.map((project, i) => (
            <ExtraProjectRow
              key={project.title}
              project={project}
              index={i}
              onOpenGallery={setLightbox}
            />
          ))}
        </div>
      </div>

      <Lightbox
        items={lightbox?.items}
        index={lightbox?.index ?? 0}
        onIndexChange={(nextIndex) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
        onClose={() => setLightbox(null)}
      />
    </section>
  );
}
