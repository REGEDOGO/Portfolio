"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { OrnateCorners } from "./Ornaments";
import Lightbox, { type LightboxItem } from "./Lightbox";
import { site, type Project, type ProjectImage } from "@/config/site";

type LightboxState = {
  items: LightboxItem[];
  index: number;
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
                src={activeImage.src}
                alt={activeImage.alt}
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

                <div className="carousel-dots" role="tablist" aria-label="Wybierz widok projektu">
                  {gallery.map((img, dotIndex) => (
                    <button
                      key={img.src}
                      type="button"
                      role="tab"
                      aria-selected={dotIndex === slide}
                      aria-label={img.caption ?? img.alt}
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

        {/* Opinie klientów */}
        <div id="opinie" className="subhead" style={{ marginTop: "clamp(56px, 8vw, 84px)" }}>
          <SectionHeading
            eyebrow="Rekomendacje"
            title="Opinie klientów"
            compact
          />
        </div>

        {site.testimonials.length > 0 ? (
          <div className="testimonials-grid">
            {site.testimonials.map((item) => (
              <motion.blockquote
                key={item.author}
                className="testimonial-card frame"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55 }}
              >
                <OrnateCorners />
                <p className="testimonial-quote">„{item.quote}”</p>
                {item.result ? <p className="testimonial-result">{item.result}</p> : null}
                <footer className="testimonial-author">
                  <strong>{item.author}</strong>
                  {item.role ? <span> · {item.role}</span> : null}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        ) : (
          <motion.div
            className="testimonials-empty frame"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55 }}
          >
            <OrnateCorners />
            <span className="testimonials-mark" aria-hidden="true">„ ”</span>
            <p className="testimonials-empty-title">Tu pojawią się opinie klientów</p>
            <p className="testimonials-empty-text">
              Zbieram pierwsze rekomendacje oraz opisy efektów zrealizowanych stron — wkrótce
              pojawią się w tym miejscu.
            </p>
          </motion.div>
        )}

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
