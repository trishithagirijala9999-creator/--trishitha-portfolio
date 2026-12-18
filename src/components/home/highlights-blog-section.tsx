"use client";

import * as React from "react";
import { BookOpen, Code2, Cpu, ArrowUpRight } from "lucide-react";

const LEARNING_HIGHLIGHTS = [
  {
    category: "Academic Track",
    title: "B.Tech CSE (AI & ML) Core Curriculum",
    summary:
      "Strengthening computer science fundamentals across Data Structures, Algorithms, DBMS, and Machine Learning at Sasi Institute of Technology & Engineering (CGPA: 8.7/10).",
    href: "#about",
    ctaLabel: "View Education",
    icon: BookOpen,
  },
  {
    category: "Full-Stack Engineering",
    title: "End-to-End Web & Database Builds",
    summary:
      "Designing type-safe full-stack interfaces and persistent database layers using Next.js, TypeScript, Prisma ORM, PostgreSQL, MongoDB, and Vitest verification suites.",
    href: "#projects",
    ctaLabel: "View Projects",
    icon: Code2,
  },
  {
    category: "Applied AI & Hackathons",
    title: "Generative AI Workflows & Rapid Prototyping",
    summary:
      "Applying Python, Streamlit, Google Gemini API, and Prompt Engineering across competitive sprints including Smart India Hackathon and Build with AI 2026.",
    href: "#hackathons",
    ctaLabel: "View Hackathons",
    icon: Cpu,
  },
];

export function HighlightsBlogSection() {
  return (
    <section
      id="highlights"
      className="py-14 sm:py-20 bg-[#F8FAFC] text-slate-900 border-b border-slate-200 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#F97316] mb-2">
              Continuous Learning
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Learning Updates &amp;{" "}
              <span className="text-[#F97316]">Highlights</span>
            </h2>
          </div>

          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F97316] hover:bg-orange-600 text-white text-xs sm:text-sm font-semibold transition-colors self-start sm:self-auto"
          >
            <span>See All Work</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* 3-Column Card Layout matching Reference Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEARNING_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-3xl bg-white border border-slate-200 hover:border-orange-300 p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#F97316] text-[11px] font-semibold">
                      {item.category}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-slate-900 group-hover:bg-[#F97316] text-white flex items-center justify-center transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#F97316] transition-colors leading-snug mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 group-hover:text-[#F97316] transition-colors"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
