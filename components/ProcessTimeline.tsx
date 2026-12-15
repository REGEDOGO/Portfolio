"use client";

import { useEffect, useRef, useState } from "react";
import type { ProcessStep } from "@/config/site";

const STEP_DURATION_MS = 4800;

export default function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [inView, setInView] = useState(false);

  const count = steps.length;
  const activeStep = steps[active] ?? steps[0];
  const isTimerPaused = paused || hoverPaused || focusPaused;

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || isTimerPaused || count <= 1) return;

    const id = window.setTimeout(() => {
      setActive((prev) => (prev + 1) % count);
    }, STEP_DURATION_MS);

    return () => window.clearTimeout(id);
  }, [active, inView, isTimerPaused, count]);

  const handleSelect = (idx: number) => {
    setActive(idx);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + count) % count);
  };

  const handleNext = () => {
    setActive((prev) => (prev + 1) % count);
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActive((idx + 1) % count);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActive((idx - 1 + count) % count);
    }
  };

  const progressRatio = count > 1 ? active / (count - 1) : 0;

  return (
    <div
      ref={containerRef}
      className={
        isTimerPaused
          ? "timeline-wrap is-paused"
          : inView
            ? "timeline-wrap is-playing"
            : "timeline-wrap"
      }
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={(e) => {
        if (e.target instanceof HTMLElement && e.target.matches(":focus-visible")) {
          setFocusPaused(true);
        }
      }}
      onBlur={(e) => {
        if (
          containerRef.current &&
          (!e.relatedTarget ||
            !containerRef.current.contains(e.relatedTarget as Node))
        ) {
          setFocusPaused(false);
        }
      }}
    >
      <div className="timeline-header">
        <div className="timeline-title-group">
          <h3 className="subsection-title">Etapy współpracy</h3>
          <span className="timeline-counter" aria-live="polite">
            Etap {String(active + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </span>
        </div>

        <div className="timeline-controls">
          <button
            type="button"
            className="timeline-ctrl-btn"
            onClick={handlePrev}
            aria-label="Poprzedni etap współpracy"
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
            className={
              paused ? "timeline-toggle" : "timeline-toggle is-auto"
            }
            aria-pressed={!paused}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? "Wznów" : "Wstrzymaj"}
          </button>

          <button
            type="button"
            className="timeline-ctrl-btn"
            onClick={handleNext}
            aria-label="Następny etap współpracy"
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
        </div>
      </div>

      <div className="timeline-track-area">
        <div className="timeline-rail" aria-hidden="true">
          <span
            className="timeline-rail-fill"
            style={{ transform: `scaleX(${progressRatio})` }}
          />
        </div>

        <div
          className="timeline-nodes"
          role="tablist"
          aria-label="Oś etapów współpracy"
        >
          {steps.map((step, idx) => {
            const isActive = idx === active;
            const isDone = idx < active;
            const nodeClass = [
              "timeline-node",
              isActive ? "is-active" : "",
              isDone ? "is-done" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <button
                key={step.shortTitle}
                type="button"
                role="tab"
                id={`timeline-tab-${idx}`}
                aria-selected={isActive}
                aria-controls="timeline-panel"
                tabIndex={isActive ? 0 : -1}
                className={nodeClass}
                onClick={() => handleSelect(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                <span className="timeline-node-num">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="timeline-node-name">{step.shortTitle}</span>
                {isActive && !paused && inView ? (
                  <span
                    key={`timer-${active}`}
                    className="timeline-node-timer"
                    aria-hidden="true"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {activeStep ? (
        <div
          key={active}
          id="timeline-panel"
          role="tabpanel"
          aria-labelledby={`timeline-tab-${active}`}
          className="timeline-panel"
        >
          <div className="timeline-panel-num" aria-hidden="true">
            {String(active + 1).padStart(2, "0")}
          </div>

          <div className="timeline-panel-body">
            <div className="timeline-panel-head">
              <h4 className="timeline-panel-title">{activeStep.title}</h4>
              <span className="timeline-duration">{activeStep.duration}</span>
            </div>

            <p className="timeline-panel-desc">{activeStep.desc}</p>
            <p className="timeline-panel-result">{activeStep.deliverable}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
