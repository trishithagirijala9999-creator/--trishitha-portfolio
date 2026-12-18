"use client";

import * as React from "react";
import { Building2, CheckCircle2 } from "lucide-react";

const RESPONSIBILITIES = [
  "Communicating with clients after project confirmation.",
  "Gathering and organizing project requirements.",
  "Assigning tasks to team members.",
  "Coordinating project progress and completion.",
  "Coordinating team payments after project completion.",
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-24 bg-white text-slate-900 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching reference vertical timeline */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#F97316] text-xs font-semibold uppercase tracking-wider mb-3">
            Experience
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            My Work <span className="text-[#F97316]">Experience</span>
          </h2>
        </div>

        {/* Vertical Timeline Layout */}
        <div className="max-w-4xl mx-auto relative">
          {/* Desktop Vertical Dashed Timeline Spine */}
          <div
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 border-l-2 border-dashed border-slate-300"
            aria-hidden="true"
          />

          {/* Experience Row 1: Organization & Role */}
          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start mb-10 md:mb-14">
            {/* Left Column (Organization) */}
            <div className="md:col-span-5 md:text-right md:pr-6">
              <div className="inline-flex md:flex-row-reverse items-center gap-2.5 mb-1.5">
                <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-200 text-[#F97316] flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                  Raambow Tech Solutions
                </h3>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-500">
                Operations &amp; Coordination Role
              </p>
            </div>

            {/* Center Node (Orange Ring + Dot) */}
            <div className="hidden md:flex md:col-span-2 justify-center pt-1.5 relative z-10">
              <div className="w-9 h-9 rounded-full border-2 border-dashed border-slate-800 bg-white flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-[#F97316]" />
              </div>
            </div>

            {/* Right Column (Designation & Overview) */}
            <div className="md:col-span-5 md:pl-6">
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5 sm:p-6">
                <h4 className="text-lg font-bold text-slate-900 mb-1">
                  Administrator
                </h4>
                <p className="text-xs font-semibold text-[#F97316] uppercase tracking-wider mb-2.5">
                  Team Administration &amp; Delivery Coordination
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Managing post-confirmation client communication, structured requirement collection, task allocation across team members, milestone tracking, and payment coordination upon completion.
                </p>
              </div>
            </div>
          </div>

          {/* Experience Row 2: Key Responsibilities */}
          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
            {/* Left Column */}
            <div className="md:col-span-5 md:text-right md:pr-6">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
                Core Responsibilities
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Client &amp; team workflow management
              </p>
            </div>

            {/* Center Node (Dark Charcoal Inner Dot) */}
            <div className="hidden md:flex md:col-span-2 justify-center pt-1.5 relative z-10">
              <div className="w-9 h-9 rounded-full border-2 border-dashed border-slate-800 bg-white flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-slate-900" />
              </div>
            </div>

            {/* Right Column */}
            <div className="md:col-span-5 md:pl-6">
              <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs">
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                  {RESPONSIBILITIES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                      <span>{item}</span>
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
