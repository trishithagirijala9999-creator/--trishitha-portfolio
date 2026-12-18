"use client";

import * as React from "react";
import {
  Code2,
  Sparkles,
  Brain,
  MessageSquare,
  Users2,
  Trophy,
  ArrowUpRight,
} from "lucide-react";

const STRENGTH_CARDS = [
  {
    number: "01",
    title: "Practical Project Development",
    description:
      "Hands-on experience building end-to-end applications across construction records, agricultural marketplaces, advisory systems, and Python games.",
    icon: Code2,
  },
  {
    number: "02",
    title: "AI-Assisted Development",
    description:
      "Experience leveraging AI coding assistants and automation workflows to speed up implementation, debugging, and iterative software delivery.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Full-Stack & Generative AI Interest",
    description:
      "Strong focus on combining modern web frameworks (React, Next.js, TypeScript) with Generative AI, Google Gemini API, and Prompt Engineering.",
    icon: Brain,
  },
  {
    number: "04",
    title: "Client Communication",
    description:
      "Direct experience communicating with clients after project confirmation to clarify scope, collect feedback, and maintain alignment.",
    icon: MessageSquare,
  },
  {
    number: "05",
    title: "Team Coordination",
    description:
      "Experience organizing requirements, delegating tasks across team members, tracking progress milestones, and coordinating project completion.",
    icon: Users2,
  },
  {
    number: "06",
    title: "Hackathon Participation",
    description:
      "Active participation across five competitive hackathons and technical workshops focused on rapid prototyping and collaborative problem-solving.",
    icon: Trophy,
  },
];

export function WhyHireMeSection() {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="why-hire-me"
      className="py-10 sm:py-14 bg-white scroll-mt-20"
    >
      <div className="mx-2 sm:mx-4 lg:mx-6 rounded-[32px] sm:rounded-[44px] bg-[#F2F4F7] border border-slate-200 py-14 sm:py-20 px-4 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Top Header & Factual Summary Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-10 border-b border-slate-200">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#F97316] mb-2">
                Candidate Fit
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-3">
                Why <span className="text-[#F97316]">Hire Me?</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Third-year Computer Science &amp; Engineering (AI &amp; ML) student combining practical software engineering projects, hackathon prototyping, and structured client and team coordination experience.
              </p>
            </div>

            {/* Factual Metrics + Contact Me CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 shrink-0">
              <div className="flex items-center gap-6 px-5 py-3.5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    8.7<span className="text-[#F97316]">/10</span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-semibold">
                    Academic CGPA
                  </p>
                </div>
                <div className="w-px h-8 bg-slate-200" aria-hidden="true" />
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    5
                  </div>
                  <p className="text-[11px] text-slate-500 font-semibold">
                    Projects Built
                  </p>
                </div>
                <div className="w-px h-8 bg-slate-200" aria-hidden="true" />
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    5
                  </div>
                  <p className="text-[11px] text-slate-500 font-semibold">
                    Hackathons
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#F97316] hover:bg-orange-600 text-white text-sm font-bold transition-all shadow-sm cursor-pointer shrink-0"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 6 Strength Cards Grid (Text-Focused, Balanced 3x2 Desktop / 2x3 Tablet / 1x6 Mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {STRENGTH_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.number}
                  className="group rounded-3xl bg-white border border-slate-200 hover:border-orange-300 p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                      <div className="w-10 h-10 rounded-2xl bg-orange-50 border border-orange-200 text-[#F97316] group-hover:bg-[#F97316] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-400">
                        {card.number}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#F97316] transition-colors mb-2 leading-snug">
                      {card.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
