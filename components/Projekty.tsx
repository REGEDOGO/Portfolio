"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { OrnateCorners } from "./Ornaments";
import Lightbox from "./Lightbox";
import { site, type Project } from "@/config/site";

type LightboxState = {
  images: string[];
  index: number;
  alt: string;
  caption?: string;
};

function ProjectCard({
  project,
  index,
  onOpenGallery,
}: {
  project: Project;
  index: number;
  onOpenGallery: (state: LightboxState) => void;
}) {
  const gallery =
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
      className="project frame"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: (index % 3) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
    >
      <OrnateCorners />

      <div
        className={
          activeImage ? "project-visual project-visual--image" : "project-visual"
        }
      >
        <span className="project-num">{String(index + 1).padStart(2, "0")}</span>

        {activeImage ? (
          <>
            <button
              type="button"
              className="project-img-btn"
              onClick={() =>
                onOpenGallery({
                  images: gallery,
                  index: slide,
                  alt: `Podgląd — ${project.title}`,
                  caption: project.title,
                })
              }
              aria-label={`Powiększ zdjęcie projektu ${project.title} na pełny ekran`}
            >
              <img
                src={activeImage}
                alt={`Podgląd ${slide + 1} — ${project.title}`}
                className="project-img"
              />
              <span className="img-zoom-hint" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Pełny ekran
              </span>
            </button>

            {hasMultiple ? (
              <>
                <button
                  type="button"
                  className="carousel-arrow carousel-arrow--prev"
                  onClick={prevSlide}
                  aria-label="Poprzednie zdjęcie"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M15 6 L9 12 L15 18"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  className="carousel-arrow carousel-arrow--next"
                  onClick={nextSlide}
                  aria-label="Następne zdjęcie"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M9 6 L15 12 L9 18"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <div className="carousel-dots" role="tablist" aria-label="Wybierz zdjęcie">
                  {gallery.map((imgSrc, dotIndex) => (
                    <button
                      key={imgSrc}
                      type="button"
                      role="tab"
                      aria-selected={dotIndex === slide}
                      aria-label={`Zdjęcie ${dotIndex + 1} z ${gallery.length}`}
                      className={
                        dotIndex === slide
                          ? "carousel-dot carousel-dot--active"
                          : "carousel-dot"
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        setSlide(dotIndex);
                      }}
                    />
                  ))}
                </div>
              </>
            ) : null}
          </>
        ) : (
          <div className="glyph-frame">
            <span
              className="glyph"
              style={{ fontSize: project.glyph.length > 1 ? "2.4rem" : "3.2rem" }}
            >
              {project.glyph}
            </span>
          </div>
        )}
      </div>

      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.desc}</p>
        <div className="chips">
          {project.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>

        {project.note ? <p className="project-note">{project.note}</p> : null}

        {project.url ? (
          <div className="project-actions">
            <a
              className="btn btn-primary project-btn"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Przejdź na stronę →
            </a>
          </div>
        ) : project.status ? (
          <div className="project-actions">
            <span className="btn btn-status project-btn" aria-label={`Status: ${project.status}`}>
              <span className="status-dot" aria-hidden="true" />
              {project.status}
            </span>
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}

function gridClassFor(count: number) {
  if (count === 1) return "grid-projects grid-projects--single";
  if (count === 2) return "grid-projects grid-projects--double";
  return "grid-projects";
}

export default function Projekty() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  return (
    <section id="projekty" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Projekty"
          title="Wybrane realizacje"
          lead="Każda realizacja to osobna historia — przegląd projektów, nad którymi pracowałem, wraz z technologiami, które w nich wykorzystałem."
        />

        <div className={gridClassFor(site.projects.length)}>
          {site.projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              onOpenGallery={setLightbox}
            />
          ))}
        </div>

        {site.extraProjects.length > 0 ? (
          <>
            <div className="subhead" style={{ marginTop: "clamp(56px, 8vw, 84px)" }}>
              <SectionHeading
                eyebrow="Poza stronami www"
                title="Dodatkowe projekty"
                compact
              />
            </div>

            <div className={gridClassFor(site.extraProjects.length)}>
              {site.extraProjects.map((project, i) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={i}
                  onOpenGallery={setLightbox}
                />
              ))}
            </div>
          </>
        ) : null}

        <motion.p
          className="projects-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Kolejne realizacje są w przygotowaniu — chętnie opowiem o detalach współpracy.
        </motion.p>
      </div>

      <Lightbox
        images={lightbox?.images}
        index={lightbox?.index ?? 0}
        onIndexChange={(nextIndex) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
        alt={lightbox?.alt ?? ""}
        caption={lightbox?.caption}
        onClose={() => setLightbox(null)}
      />
    </section>
  );
}
