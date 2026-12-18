"use client";

import * as React from "react";
import { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Lock,
  Pause,
  Play,
} from "lucide-react";
import { PROJECTS, Project } from "@/data/portfolio-data";
import { ProjectDetailsModal } from "@/components/home/project-details-modal";

function CardVisualPreview({ project }: { project: Project }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.screenshot && !imgFailed) {
    return (
      <div className="relative w-full aspect-[16/9] bg-slate-100 border-b border-slate-200 overflow-hidden">
        <img
          src={project.screenshot}
          alt={`${project.name} project preview`}
          onError={() => setImgFailed(true)}
          draggable={false}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] select-none"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[16/9] bg-dark-diagonal border-b border-slate-200 p-4 sm:p-5 flex flex-col justify-between overflow-hidden select-none">
      <div
        className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-[#F97316]/20 blur-2xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="px-2.5 py-0.5 rounded-full bg-[#F97316]/20 border border-[#F97316]/40 text-[#FDBA74] text-[10px] font-semibold">
          {project.category}
        </span>
        <span className="text-xs font-mono font-bold text-neutral-400">
          {project.number}
        </span>
      </div>

      <div className="relative z-10">
        <span className="text-[11px] font-medium text-neutral-400 block mb-0.5">
          {project.platform}
        </span>
        <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
          {project.name}
        </h3>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Responsive card dimensions
  const [cardDims, setCardDims] = useState({ width: 348, gap: 24 });

  // Continuous modular scroll position in card units (0 .. PROJECTS.length)
  const offsetRef = useRef(0);
  const targetJumpRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const didDragMoveRef = useRef(false);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const N = PROJECTS.length;
  const step = cardDims.width + cardDims.gap;

  // Responsive card sizing across desktop, tablet, and mobile
  useEffect(() => {
    const updateDims = () => {
      const vw = window.innerWidth;
      if (vw < 640) {
        setCardDims({ width: Math.min(290, vw - 56), gap: 16 });
      } else if (vw < 1024) {
        setCardDims({ width: 320, gap: 20 });
      } else {
        setCardDims({ width: 348, gap: 24 });
      }
    };
    updateDims();
    window.addEventListener("resize", updateDims);
    return () => window.removeEventListener("resize", updateDims);
  }, []);

  // Position all N unique project cards cyclically around center (no card duplication)
  const layoutCards = useCallback(
    (virtualIdx: number) => {
      for (let i = 0; i < N; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const wrapped = ((((i - virtualIdx) % N) + N + N / 2) % N) - N / 2;
        const xPx = wrapped * step;
        el.style.transform = `translate3d(calc(-50% + ${xPx}px), 0, 0)`;
        el.style.zIndex = Math.abs(wrapped) < 0.6 ? "15" : "10";
      }

      const nearest = ((Math.round(virtualIdx) % N) + N) % N;
      setActiveIndex((prev) => (prev !== nearest ? nearest : prev));
    },
    [N, step]
  );

  // Position synchronously before initial paint
  useLayoutEffect(() => {
    layoutCards(offsetRef.current);
  }, [layoutCards]);

  // Continuous right-to-left sliding loop + smooth arrow/dot transitions
  useEffect(() => {
    let rafId: number;
    let lastTime = performance.now();
    const speedCardsPerSec = 0.24;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (targetJumpRef.current !== null) {
        const diff =
          ((((targetJumpRef.current - offsetRef.current) % N) + N + N / 2) % N) -
          N / 2;
        if (Math.abs(diff) < 0.005 || shouldReduceMotion) {
          offsetRef.current = ((targetJumpRef.current % N) + N) % N;
          targetJumpRef.current = null;
        } else {
          offsetRef.current =
            (((offsetRef.current + diff * Math.min(1, dt * 10)) % N) + N) % N;
        }
        layoutCards(offsetRef.current);
      } else if (
        !isHovered &&
        !isDraggingRef.current &&
        !selectedProject &&
        !shouldReduceMotion
      ) {
        offsetRef.current = (offsetRef.current + speedCardsPerSec * dt) % N;
        layoutCards(offsetRef.current);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [N, isHovered, selectedProject, shouldReduceMotion, layoutCards]);

  const handleStep = useCallback(
    (delta: number) => {
      const base =
        targetJumpRef.current !== null
          ? targetJumpRef.current
          : Math.round(offsetRef.current);
      targetJumpRef.current = ((base + delta) % N + N) % N;
    },
    [N]
  );

  const handleJumpTo = (idx: number) => {
    targetJumpRef.current = idx;
  };

  // Drag / swipe interactions
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;

    isDraggingRef.current = true;
    targetJumpRef.current = null;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    didDragMoveRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (!didDragMoveRef.current && Math.abs(dx) > 6) {
      didDragMoveRef.current = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore if already released
      }
    }
    if (didDragMoveRef.current) {
      const nextOffset =
        (((dragStartOffsetRef.current - dx / step) % N) + N) % N;
      offsetRef.current = nextOffset;
      layoutCards(nextOffset);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleCardClick = (project: Project) => {
    if (didDragMoveRef.current) {
      didDragMoveRef.current = false;
      return;
    }
    setSelectedProject(project);
  };

  return (
    <section
      id="projects"
      className="py-14 sm:py-20 bg-white text-slate-900 border-b border-slate-200 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#F97316] mb-2">
              My Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-2">
              My <span className="text-[#F97316]">Projects</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Hover to pause, drag or swipe horizontally, use the arrows, or click any project to view full details.
            </p>
          </div>

          {/* Slide Counter & Auto-Slide Status */}
          <div className="inline-flex items-center gap-3 self-start sm:self-auto px-4 py-2 rounded-full bg-[#F8FAFC] border border-slate-200 text-xs font-semibold text-slate-700">
            <span className="font-mono text-[#F97316]">
              0{activeIndex + 1} / 0{N}
            </span>
            <span className="w-px h-3.5 bg-slate-300" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              {isHovered || shouldReduceMotion ? (
                <>
                  <Pause className="w-3 h-3 text-[#F97316]" />
                  <span>Paused</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
                  <span>Sliding</span>
                </>
              )}
            </span>
          </div>
        </div>

        {/* Continuous Horizontal Multi-Card Carousel */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative"
          role="region"
          aria-roledescription="carousel"
          aria-label="Continuous projects showcase"
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Previous project"
            className="hidden sm:flex absolute -left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white hover:bg-[#F97316] text-slate-800 hover:text-white border border-slate-200 hover:border-[#F97316] shadow-md items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Next project"
            className="hidden sm:flex absolute -right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white hover:bg-[#F97316] text-slate-800 hover:text-white border border-slate-200 hover:border-[#F97316] shadow-md items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Clipped Horizontal Track Surface */}
          <div
            ref={trackRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative w-full h-[465px] sm:h-[485px] overflow-hidden cursor-grab active:cursor-grabbing touch-pan-y select-none"
          >
            {/* Subtle Side Edge Fades on Wide Screens */}
            <div
              className="hidden md:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="hidden md:block absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none"
              aria-hidden="true"
            />

            {/* Render ONLY the N unique projects once (zero duplicate cards) */}
            {PROJECTS.map((project, index) => (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                onClick={() => handleCardClick(project)}
                style={{
                  width: `${cardDims.width}px`,
                  left: "50%",
                  top: "8px",
                }}
                className="group absolute rounded-3xl bg-white border border-slate-200 hover:border-orange-300 overflow-hidden shadow-xs hover:shadow-lg transition-[border-color,box-shadow] flex flex-col justify-between h-[445px] sm:h-[465px] will-change-transform cursor-pointer"
              >
                <div>
                  <CardVisualPreview project={project} />

                  <div className="p-5 pb-3">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#F97316] transition-colors truncate">
                        {project.name}
                      </h3>
                      <span className="text-[10px] font-semibold text-slate-500 shrink-0">
                        {project.status}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3.5 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Technology Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full bg-[#F8FAFC] border border-slate-200 text-slate-700 text-[11px] font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 4 && (
                        <span className="px-2 py-0.5 text-slate-500 text-[11px] font-semibold">
                          +{project.stack.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Verified Links & View Details Button */}
                <div className="px-5 py-3.5 border-t border-slate-100 bg-[#F8FAFC]/70 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {project.githubVerified && project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-300 bg-white hover:border-slate-900 text-slate-800 text-xs font-semibold transition-colors"
                        aria-label={`View ${project.name} on GitHub`}
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-500 text-[11px] font-medium">
                        <Lock className="w-3 h-3" />
                        <span>Private</span>
                      </span>
                    )}

                    {project.demoVerified && project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#F97316] hover:bg-orange-600 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Details</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Controls: Mobile Arrows + Pagination Dots */}
          <div className="mt-4 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous project"
              className="sm:hidden w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-[#F97316] hover:border-[#F97316] text-slate-700 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Project carousel indicators"
            >
              {PROJECTS.map((proj, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Jump to ${proj.name}`}
                    onClick={() => handleJumpTo(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      isActive
                        ? "w-8 bg-[#F97316]"
                        : "w-2.5 bg-slate-300 hover:bg-orange-300"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next project"
              className="sm:hidden w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-[#F97316] hover:border-[#F97316] text-slate-700 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Project Details Modal */}
      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
