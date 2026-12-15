"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import Lightbox, { type LightboxItem } from "./Lightbox";
import { site, type ProjectImage } from "@/config/site";

type LightboxState = {
  items: LightboxItem[];
  index: number;
};

export default function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const projects = site.projects;
  const activeProject = projects[activeIdx] ?? projects[0];
  const gallery: ProjectImage[] =
    activeProject?.images && activeProject.images.length > 0
      ? activeProject.images
      : activeProject?.image
        ? [activeProject.image]
        : [];
  const activeImage = gallery[0];

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIdx((idx + 1) % projects.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIdx((idx - 1 + projects.length) % projects.length);
    }
  };

  return (
    <section id="start" className="hero">
      <div className="container hero-grid">
        <Reveal className="hero-content" delay={0}>
          <h1 className="hero-title">{site.hero.motto}</h1>
          <p className="hero-lead">{site.hero.tagline}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#kontakt">
              Zapytaj o wycenę
            </a>
            <a className="btn btn-secondary" href="#projekty">
              Zobacz realizacje
            </a>
          </div>

          <dl className="hero-highlights">
            {site.hero.highlights.map((item) => (
              <div key={item.label} className="hero-highlight">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {activeProject && activeImage ? (
          <Reveal className="hero-showcase" delay={90}>
            <div className="hero-deck">
              <div
                className="hero-tabs"
                role="tablist"
                aria-label="Szybki podgląd projektów"
              >
                {projects.map((project, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={project.title}
                      type="button"
                      role="tab"
                      id={`hero-tab-${idx}`}
                      aria-selected={isActive}
                      aria-controls={`hero-panel-${idx}`}
                      tabIndex={isActive ? 0 : -1}
                      className={isActive ? "hero-tab active" : "hero-tab"}
                      onClick={() => setActiveIdx(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    >
                      {project.shortName ?? project.title}
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                id={`hero-panel-${activeIdx}`}
                aria-labelledby={`hero-tab-${activeIdx}`}
                className="hero-panel"
              >
                <button
                  type="button"
                  className="hero-showcase-btn"
                  onClick={() =>
                    setLightbox({
                      items: gallery.map((img) => ({
                        src: img.src,
                        alt: img.alt,
                        caption: img.caption ?? activeProject.title,
                      })),
                      index: 0,
                    })
                  }
                  aria-label={`Powiększ podgląd projektu: ${activeProject.title}`}
                >
                  <img
                    key={activeImage.src}
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fetchPriority="high"
                    className="hero-showcase-img hero-showcase-img--enter"
                  />
                  <span className="zoom-badge" aria-hidden="true">
                    {gallery.length > 1
                      ? `Powiększ (${gallery.length} widoki)`
                      : "Powiększ"}
                  </span>
                </button>

                <div className="hero-deck-meta">
                  <div className="hero-deck-title-row">
                    {activeProject.status ? (
                      <span
                        className={
                          activeProject.url
                            ? "project-status project-status--live"
                            : "project-status"
                        }
                      >
                        {activeProject.status}
                      </span>
                    ) : null}
                    <span className="hero-deck-name">
                      {activeProject.title}
                    </span>
                  </div>

                  {activeProject.url ? (
                    <a
                      href={activeProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link hero-deck-link"
                    >
                      kolejkarudy.pl
                    </a>
                  ) : (
                    <a href="#projekty" className="text-link hero-deck-link">
                      Szczegóły projektu
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        ) : null}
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
