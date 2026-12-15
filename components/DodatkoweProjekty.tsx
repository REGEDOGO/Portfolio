"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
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
    <Reveal delay={index * 60}>
      <article className="extra-item">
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
              <img
                key={activeImage.src}
                src={activeImage.src}
                alt={activeImage.alt}
                className="extra-img project-img--enter"
              />
            </button>

            {hasMultiple ? (
              <>
                <button
                  type="button"
                  className="extra-arrow extra-arrow--prev"
                  onClick={prevSlide}
                  aria-label="Poprzednie zdjęcie"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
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
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M9 6 L15 12 L9 18"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <span className="extra-counter" aria-live="polite">
                  {slide + 1} / {gallery.length}
                </span>
              </>
            ) : null}
          </div>
        ) : null}

        <div className="extra-body">
          <div className="extra-meta">
            <span className="extra-index">
              {String(index + 1).padStart(2, "0")}
            </span>
            <ul className="extra-tags" aria-label="Technologie i zakres">
              {project.tags.map((tag) => (
                <li key={tag} className="extra-tag">
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <h3 className="extra-title">{project.title}</h3>
          <p className="extra-desc">{project.desc}</p>

          {hasMultiple ? (
            <div
              className="screen-pills screen-pills--compact"
              role="tablist"
              aria-label={`Widoki projektu ${project.title}`}
            >
              {gallery.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  role="tab"
                  aria-selected={idx === slide}
                  className={
                    idx === slide ? "screen-pill active" : "screen-pill"
                  }
                  onClick={() => setSlide(idx)}
                >
                  {img.label ?? `Widok ${idx + 1}`}
                </button>
              ))}
            </div>
          ) : null}

          {project.note ? <p className="extra-note">{project.note}</p> : null}
        </div>

        {project.url ? (
          <div className="extra-action">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary extra-link"
            >
              Otwórz stronę
            </a>
          </div>
        ) : null}
      </article>
    </Reveal>
  );
}

export default function DodatkoweProjekty() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  if (site.extraProjects.length === 0) return null;

  return (
    <section id="dodatkowe" className="section extra-section">
      <div className="container">
        <Reveal>
          <SectionHeading
            title="Projekty poboczne i zaplecze techniczne"
            lead="Poza stronami dla firm tworzę także aplikacje desktopowe, gry oraz materiały wideo."
          />
        </Reveal>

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
