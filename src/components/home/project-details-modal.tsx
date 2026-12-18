"use client";

import * as React from "react";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Lock,
  Play,
  GitBranch,
} from "lucide-react";
import { Project } from "@/data/portfolio-data";

interface ProjectDetailsModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailsModal({
  project,
  onClose,
}: ProjectDetailsModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
          aria-hidden="true"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 8 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-10 my-8 flex flex-col max-h-[90vh] text-slate-800"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-slate-200 flex items-start justify-between gap-4 bg-slate-50/80">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold text-[#F97316] bg-orange-50 border border-orange-200 px-2.5 py-0.5 rounded-full">
                  {project.category}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  {project.status}
                </span>
              </div>
              <h3
                id="modal-project-title"
                className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
              >
                {project.fullTitle || project.name}
              </h3>
              {project.context && (
                <p className="text-xs font-semibold text-[#F97316] mt-1">
                  {project.context}
                </p>
              )}
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shadow-2xs"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-5 sm:p-6 space-y-6 overflow-y-auto text-sm text-slate-700">
            {/* Overview */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Overview
              </h4>
              <p className="leading-relaxed text-slate-700">
                {project.description}
              </p>
            </div>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200/80">
                <h5 className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-1">
                  Problem Addressed
                </h5>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
                <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
                  Engineering Solution
                </h5>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Capabilities */}
            {project.features && project.features.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Key Implemented Capabilities
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#F97316] mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Technologies */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-800 text-xs font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Source Repositories */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <GitBranch className="w-4 h-4 text-blue-600" />
                <span>Source Repositories &amp; Links</span>
              </h4>
              {project.repositories && project.repositories.length > 0 ? (
                <div className="space-y-2">
                  {project.repositories.map((repo) => (
                    <a
                      key={repo.url}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100/80 hover:border-slate-300 transition-colors flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <Github className="w-4 h-4 text-slate-900" />
                        <span className="font-semibold text-slate-900">{repo.label}</span>
                        {repo.badge && (
                          <span className="text-[10px] bg-white border border-slate-200 px-1.5 py-0.5 rounded text-slate-600 font-mono">
                            {repo.badge}
                          </span>
                        )}
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-blue-600" />
                    </a>
                  ))}
                </div>
              ) : project.githubVerified && project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100/80 hover:border-slate-300 transition-colors flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-slate-900" />
                    <span className="font-semibold text-slate-900">View GitHub Repository</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-blue-600" />
                </a>
              ) : (
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-600 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-slate-400" />
                  <span>Repository is currently in private development staging / hackathon submission archive.</span>
                </div>
              )}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {project.repositories && project.repositories.length > 0 ? (
                project.repositories.map((repo) => (
                  <a
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-semibold transition-colors shadow-2xs"
                  >
                    <Github className="w-3.5 h-3.5 text-slate-900" />
                    <span>{repo.label}</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                ))
              ) : project.githubVerified && project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-semibold transition-colors shadow-2xs"
                >
                  <Github className="w-3.5 h-3.5 text-slate-900" />
                  <span>View Repository</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              ) : null}

              {project.demoVerified && project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F97316] hover:bg-orange-600 text-white text-xs font-semibold transition-colors shadow-xs"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Launch Live Demo</span>
                  <ExternalLink className="w-3 h-3 text-white/80" />
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer shadow-2xs"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
