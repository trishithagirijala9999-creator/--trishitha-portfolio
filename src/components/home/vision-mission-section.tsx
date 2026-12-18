"use client";

import * as React from "react";
import { Target, Compass, CheckCircle2 } from "lucide-react";
import { VISION_MISSION_CONTENT } from "@/data/portfolio-data";

export function VisionMissionSection() {
  return (
    <section id="vision-mission" className="py-16 sm:py-24 bg-[#EAF7F0] border-b border-emerald-100 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-block px-3 py-1 rounded-md bg-white border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
            {VISION_MISSION_CONTENT.label}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950 mb-3">
            Guiding Vision &amp; Engineering Mission
          </h2>
          <p className="text-base text-gray-700">
            {VISION_MISSION_CONTENT.subheading}
          </p>
        </div>

        {/* Two Visually Balanced Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vision Card */}
          <div className="p-7 sm:p-8 rounded-2xl bg-white border border-emerald-200/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-gray-950">
                  MY VISION
                </h3>
              </div>

              <p className="text-base text-gray-800 leading-relaxed mb-6 font-normal">
                {VISION_MISSION_CONTENT.vision.description}
              </p>

              <div className="space-y-3 pt-5 border-t border-emerald-100">
                <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider block">
                  Core Objectives:
                </span>
                <ul className="space-y-2.5">
                  {VISION_MISSION_CONTENT.vision.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Mission Card */}
          <div className="p-7 sm:p-8 rounded-2xl bg-white border border-emerald-200/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-gray-950">
                  MY MISSION
                </h3>
              </div>

              <p className="text-base text-gray-800 leading-relaxed mb-6 font-normal">
                {VISION_MISSION_CONTENT.mission.description}
              </p>

              <div className="space-y-3 pt-5 border-t border-emerald-100">
                <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider block">
                  Action Principles:
                </span>
                <ul className="space-y-2.5">
                  {VISION_MISSION_CONTENT.mission.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
