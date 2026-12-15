"use client";

import { useState } from "react";
import Lightbox from "./Lightbox";
import { site } from "@/config/site";

export default function Hero() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const featured = site.projects[0];
  const heroImage = featured?.image;

  return (
    <section id="start" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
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

          <dl className="hero-facts">
            {site.hero.facts.map((fact) => (
              <div key={fact.label} className="hero-fact">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {heroImage ? (
          <figure className="hero-showcase">
            <button
              type="button"
              className="hero-showcase-btn"
              onClick={() => setPreviewOpen(true)}
              aria-label={`Powiększ podgląd realizacji: ${featured.title}`}
            >
              <img
                src={heroImage.src}
                alt={heroImage.alt}
                width={920}
                height={1024}
                fetchPriority="high"
                className="hero-showcase-img"
              />
              <span className="zoom-badge" aria-hidden="true">
                Powiększ
              </span>
            </button>
            <figcaption className="hero-caption">
              <span>Wdrożenie: {featured.title}</span>
              {featured.url ? (
                <a
                  href={featured.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  kolejkarudy.pl
                </a>
              ) : null}
            </figcaption>
          </figure>
        ) : null}
      </div>

      {heroImage ? (
        <Lightbox
          src={previewOpen ? heroImage.src : null}
          alt={heroImage.alt}
          caption={heroImage.caption ?? featured.title}
          onClose={() => setPreviewOpen(false)}
        />
      ) : null}
    </section>
  );
}
