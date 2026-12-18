"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Code2, Globe, Database, Brain } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio-data";

export default function SkillsPage() {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Programming":
        return Code2;
      case "Web Development":
        return Globe;
      case "Database and Tools":
        return Database;
      case "AI":
        return Brain;
      default:
        return Code2;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#171717] py-10 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back to Portfolio Navigation */}
        <div className="mb-8">
          <Link
            href="/#skills"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-300 bg-white hover:bg-slate-50 hover:border-[#F97316] text-slate-800 text-xs sm:text-sm font-semibold transition-colors shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4 text-[#F97316]" />
            <span>Back to Portfolio</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="max-w-3xl mb-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#F97316] mb-2">
            Technical Skills
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-3">
            Skills &amp; <span className="text-[#F97316]">Toolkit</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Programming languages, web development frameworks, databases, developer tools, and AI technologies used across my projects.
          </p>
        </div>

        {/* 4 Grouped Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {SKILL_GROUPS.map((group) => {
            const Icon = getCategoryIcon(group.category);
            return (
              <div
                key={group.category}
                className="rounded-3xl bg-white border border-slate-200 hover:border-orange-300 p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-orange-50 border border-orange-200 text-[#F97316] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base sm:text-lg font-bold text-slate-900">
                          {group.category}
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {group.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#F8FAFC] hover:bg-orange-50 border border-slate-200 hover:border-orange-200 text-slate-800 text-xs font-semibold transition-colors"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
