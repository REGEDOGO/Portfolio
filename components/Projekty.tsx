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

type ProjectFilter = "all" | "live" | "concept";

function ConceptCard({
  project,
  onOpenGallery,
}: {
  project: Project;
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
    <article className="concept-card">
      {activeImage ? (
        <div className="project-media">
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
              key={activeImage.src}
              src={activeImage.src}
              alt={activeImage.alt}
              className="project-img project-img--enter"
            />
            <span className="zoom-badge" aria-hidden="true">
              Powiększ
            </span>
          </button>

          {hasMultiple ? (
            <>
              <button
                type="button"
                className="carousel-arrow carousel-arrow--prev"
                onClick={prevSlide}
                aria-label="Poprzedni widok projektu"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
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
                aria-label="Następny widok projektu"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M9 6 L15 12 L9 18"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <span className="slide-counter" aria-live="polite">
                {slide + 1} / {gallery.length}
              </span>
            </>
          ) : null}
        </div>
      ) : null}

      {hasMultiple ? (
        <div
          className="screen-pills"
          role="tablist"
          aria-label={`Widoki projektu ${project.title}`}
        >
          {gallery.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={idx === slide}
              className={idx === slide ? "screen-pill active" : "screen-pill"}
              onClick={() => setSlide(idx)}
            >
              {img.label ?? `Widok ${idx + 1}`}
            </button>
          ))}
        </div>
      ) : null}

      <div className="project-body">
        {project.status ? (
          <p className="project-status">{project.status}</p>
        ) : null}
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.desc}</p>

        <ul className="tag-list" aria-label="Wykorzystane technologie">
          {project.tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>

        {project.note ? <p className="project-note">{project.note}</p> : null}
      </div>
    </article>
  );
}

export default function Projekty() {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const liveProjects = site.projects.filter((p) => Boolean(p.url));
  const conceptProjects = site.projects.filter((p) => !p.url);

  const featured = filter !== "concept" ? liveProjects[0] : undefined;
  const featuredImage = featured?.image;
  const shownConcepts = filter !== "live" ? conceptProjects : [];

  return (
    <section id="projekty" className="section">
      <div className="container">
        <Reveal className="projekty-head-row">
          <SectionHeading
            title="Realizacje i projekty koncepcyjne"
            lead="Przegląd wdrożonej strony komercyjnej oraz autorskich projektów koncepcyjnych z podglądem poszczególnych ekranów."
          />

          <div
            className="filter-group"
            role="group"
            aria-label="Filtruj projekty"
          >
            <button
              type="button"
              aria-pressed={filter === "all"}
              className={filter === "all" ? "filter-btn active" : "filter-btn"}
              onClick={() => setFilter("all")}
            >
              Wszystkie ({site.projects.length})
            </button>
            <button
              type="button"
              aria-pressed={filter === "live"}
              className={filter === "live" ? "filter-btn active" : "filter-btn"}
              onClick={() => setFilter("live")}
            >
              Wdrożenia ({liveProjects.length})
            </button>
            <button
              type="button"
              aria-pressed={filter === "concept"}
              className={
                filter === "concept" ? "filter-btn active" : "filter-btn"
              }
              onClick={() => setFilter("concept")}
            >
              Koncepcje ({conceptProjects.length})
            </button>
          </div>
        </Reveal>

        {featured ? (
          <Reveal delay={80}>
            <article className="case-study">
              {featuredImage ? (
                <div className="case-media">
                  <button
                    type="button"
                    className="project-img-btn"
                    onClick={() =>
                      setLightbox({
                        items: [
                          {
                            src: featuredImage.src,
                            alt: featuredImage.alt,
                            caption: featuredImage.caption ?? featured.title,
                          },
                        ],
                        index: 0,
                      })
                    }
                    aria-label={`Powiększ podgląd realizacji: ${featured.title}`}
                  >
                    <img
                      src={featuredImage.src}
                      alt={featuredImage.alt}
                      width={920}
                      height={1024}
                      className="project-img"
                    />
                    <span className="zoom-badge" aria-hidden="true">
                      Powiększ
                    </span>
                  </button>
                </div>
              ) : null}

              <div className="case-body">
                {featured.status ? (
                  <p className="project-status project-status--live">
                    {featured.status}
                  </p>
                ) : null}
                <h3 className="case-title">{featured.title}</h3>
                <p className="case-desc">{featured.desc}</p>

                <ul className="tag-list" aria-label="Wykorzystane technologie">
                  {featured.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>

                {featured.url ? (
                  <div className="case-actions">
                    <a
                      className="btn btn-secondary"
                      href={featured.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Otwórz kolejkarudy.pl
                    </a>
                  </div>
                ) : null}
              </div>
            </article>
          </Reveal>
        ) : null}

        {shownConcepts.length > 0 ? (
          <Reveal className="concepts-block" delay={120}>
            <h3 className="subsection-title">Projekty koncepcyjne</h3>
            <div className="concepts-grid">
              {shownConcepts.map((project) => (
                <ConceptCard
                  key={project.title}
                  project={project}
                  onOpenGallery={setLightbox}
                />
              ))}
            </div>
          </Reveal>
        ) : null}

        {/* Opinia klienta */}
        <Reveal delay={80}>
          <div id="opinie" className="testimonial-band">
            <div className="testimonial-head">
              <h2 className="h2 h2--compact">
                {site.testimonials.length === 1
                  ? "Opinia klienta"
                  : "Opinie klientów"}
              </h2>
              <p className="testimonial-sub">
                Rekomendacja po wdrożeniu strony komercyjnej.
              </p>
            </div>

            <div className="testimonial-content">
              {site.testimonials.length > 0 ? (
                <div className="testimonials-stack">
                  {site.testimonials.map((item) => (
                    <blockquote key={item.author} className="testimonial-item">
                      <p className="testimonial-quote">„{item.quote}”</p>
                      {item.result ? (
                        <p className="testimonial-result">{item.result}</p>
                      ) : null}
                      <footer className="testimonial-author">
                        <strong>{item.author}</strong>
                        {item.role ? <span>, {item.role}</span> : null}
                        {item.date ? <span>, {item.date}</span> : null}
                      </footer>
                    </blockquote>
                  ))}
                </div>
              ) : (
                <p className="testimonial-empty">
                  Zbieram pierwsze rekomendacje oraz opisy efektów zrealizowanych
                  stron.
                </p>
              )}
            </div>
          </div>
        </Reveal>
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
